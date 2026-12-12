#!/bin/bash
# M10 Workshop. Run on the Mac, never on the board. macOS Bash 3.2.
set -u
export PATH=/usr/bin:/bin:/usr/sbin:/sbin LC_ALL=C
umask 077
mode=${1:-check}
case "$mode" in
  check|watch|fix|prepare|restore) ;;
  *) echo 'Usage: bash mac-m10.sh [check|watch|prepare|fix|restore]'; exit 2;;
esac
[[ $(uname -s) == Darwin ]] || { echo 'Mac only / 请在 Mac 上运行'; exit 2; }
board=10.1.2.3
store="$HOME/Library/Application Support/M10-Workshop"
fail(){ echo "$*" >&2; exit 1; }
dev(){ route -n get "$1" 2>/dev/null | awk '/interface:/{print $2;exit}'; }
# Parse the numbered service and its device together, including disabled services.
services(){
 networksetup -listnetworkserviceorder | awk '
 /^\(([0-9]+|\*)\) / {name=$0; sub(/^\(([0-9]+|\*)\) /,"",name); next}
 /^\(Hardware Port:/ && name!="" {d=$0;sub(/^.*Device: /,"",d);sub(/\).*$/,"",d);print d "\t" name;name=""}'
}
names(){ printf '%s\n' "$1" | cut -f2-; }
read_order(){
 rows=$(services)
 [[ -n "$rows" ]] || fail 'Cannot read network service order.'
 order=$(names "$rows")
 count=$(networksetup -listallnetworkservices | awk 'NR>1 && NF{n++}END{print n+0}')
 [[ $(printf '%s\n' "$order" | wc -l) -eq $count ]] || fail 'Incomplete service list. Use System Settings / 请手动调整服务顺序。'
}
apply(){
 local item
 local -a args
 args=()
 while IFS= read -r item; do
  [[ -n "$item" && "$item" != -* ]] || return 1
  args+=("$item")
 done <<< "$1"
 sudo networksetup -ordernetworkservices "${args[@]}"
}
outside(){ curl -4 -s -o /dev/null --connect-timeout 3 --max-time 6 https://www.workbuddy.cn/; }
wifi_dev(){ networksetup -listallhardwareports | awk '/^Hardware Port: (Wi-Fi|AirPort)$/{getline;print $2;exit}'; }
inspect(){
 usb=$(dev "$board"); defaultdev=$(dev default)
 ip=''; ssh=0; web=0; wan=0; dns=0
 if [[ -n "$usb" ]];then ip=$(ipconfig getifaddr "$usb" 2>/dev/null || :);fi
 if [[ "$ip" == 10.1.2.* && "$ip" != "$board" && "$usb" != "$wifi" && "$usb" == en* ]]; then
  nc -z -G 2 "$board" 22 >/dev/null 2>&1 && ssh=1
  nc -z -G 2 "$board" 80 >/dev/null 2>&1 && web=1
 fi
 outside && wan=1
 scutil --dns | awk '/^resolver #/{n++} n==1 && /nameserver\[[0-9]+\] : 10\.1\.2\.3$/{hit=1} END{exit !hit}' && dns=1
 echo "Wi-Fi=$wifi default=$defaultdev board_route=$usb local_ip=$ip SSH=$ssh HTTP=$web WorkBuddy_HTTPS=$wan primary_DNS_includes_M10=$dns"
}
match_board(){
 [[ -n "$wifi" && -n "$usb" && "$usb" != "$wifi" && "$ip" == 10.1.2.* && "$ip" != "$board" && $((ssh+web)) -gt 0 ]] || return 1
 networksetup -listallhardwareports | awk -v dev="$usb" '/^Hardware Port: /{port=tolower($0)} $1=="Device:" && $2==dev && port~/unihiker/{ok=1}END{exit !ok}' ||
 services | awk -F '\t' -v dev="$usb" '$1==dev && tolower($2)~/unihiker/{ok=1}END{exit !ok}'
}
wifi=$(wifi_dev)
if [[ "$mode" == restore ]];then
 read_order
 [[ -f "$store/after" && -f "$store/before" && "$order" == "$(cat "$store/after")" ]] || fail 'No matching backup. Reconnect the board and check service order manually.'
 before=$(cat "$store/before")
 [[ "$(printf '%s\n' "$before" | sort)" == "$(printf '%s\n' "$order" | sort)" ]] || fail 'Services changed.'
 apply "$before" && [[ "$(names "$(services)")" == "$before" ]] || fail 'Restore failed. Check System Settings.'
 echo 'Restored / 已恢复原顺序';exit 0
fi
if [[ "$mode" == prepare || "$mode" == watch ]];then
 [[ -n "$wifi" && "$(dev default)" == "$wifi" ]] && outside || fail 'Start with working Wi-Fi and M10 unplugged / 先拔板，确认 Wi-Fi 正常。'
 if [[ "$mode" == prepare ]];then sudo -v || fail 'Admin approval required.';fi
 echo 'Connect M10 now / 现在插入 M10，等待最多约 90 秒。'
 for ((i=0;i<45;i++));do
  d=$(dev "$board")
  if [[ -n "$d" && "$d" != "$wifi" && "$(ipconfig getifaddr "$d" 2>/dev/null)" == 10.1.2.* ]];then sleep 2; if nc -z -G 1 "$board" 22 >/dev/null 2>&1 || nc -z -G 1 "$board" 80 >/dev/null 2>&1; then break; fi; fi
  sleep 2
 done
fi
inspect
if [[ $wan == 1 && $((ssh+web)) -gt 0 ]];then echo 'Both probes passed / 板端口和外网探测通过';exit 0;fi
if [[ "$mode" == watch || "$mode" == check ]];then
 echo 'Read only / 仅检查。SSH 或 HTTP 为 1 表示端口可达。请参阅 MAC.md。';exit 3
fi
match_board || fail 'Cannot confidently identify UNIHIKER. No change / 无法确认板卡网卡，未改动。'
[[ "$defaultdev" == "$usb" && -n "$(ipconfig getifaddr "$wifi" 2>/dev/null)" ]] || fail 'Default route is not M10 or Wi-Fi unavailable. No change / 请检查 DNS、VPN 或 Wi-Fi。'
[[ "$(ipconfig getifaddr "$wifi")" != 10.1.2.* ]] || fail 'Overlapping subnet / 网段冲突，未改动。'
if scutil --nc list | grep -q '(Connected)'; then fail 'VPN active. No change.';fi
read_order
before=$order
target=$(printf '%s\n' "$rows" | awk -F '\t' -v w="$wifi" -v b="$usb" '
 {a[NR]=$2;if($1==w){wi=NR;n++}if($1==b){bi=NR;m++}}
 END{if(n!=1||m!=1||bi>=wi)exit 1;for(i=1;i<=NR;i++){if(i==bi)continue;print a[i];if(i==wi)print a[bi]}}') || fail 'Ambiguous or already ordered. No change.'
mkdir -p "$store" || exit 1
printf '%s\n' "$before" > "$store/before" && printf '%s\n' "$target" > "$store/after" || exit 1
[[ "$(names "$(services)")" == "$before" && "$(dev default)" == "$usb" && "$(dev "$board")" == "$usb" ]] || fail 'Network services changed. Retry.'
echo 'Moving only UNIHIKER below Wi-Fi / 仅将行空板移至 Wi-Fi 后面'
apply "$target" || fail 'Permission or order change failed. Verify service order.'
sleep 3
inspect
if [[ "$defaultdev" == "$wifi" && "$wan" == 1 && "$usb" != "$wifi" && $((ssh+web)) -gt 0 && "$(names "$(services)")" == "$target" ]];then
 echo 'Verified / 已验证。恢复命令: bash mac-m10.sh restore';exit 0
fi
[[ "$(names "$(services)")" == "$target" ]] || fail 'Service list changed; review manually.'
apply "$before" && [[ "$(names "$(services)")" == "$before" ]] || fail 'Restore failed. Check System Settings.'
fail 'Verification failed, original order restored / 验证未通过，已回退。'

