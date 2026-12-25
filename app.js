const $=id=>document.getElementById(id);
let price=26024, position=null, realized=0, trades=[], scans=0;
const fmt=n=>Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
function save(){localStorage.setItem("iq_state",JSON.stringify({price,position,realized,trades,scans}));}
function load(){try{const s=JSON.parse(localStorage.getItem("iq_state"));if(s){price=s.price??price;position=s.position??null;realized=s.realized??0;trades=s.trades??[];scans=s.scans??0;}}catch(e){}}
function render(){
 $("demoPrice").textContent=fmt(price);$("current").textContent=fmt(price);
 $("realized").textContent="₹"+fmt(realized);$("closed").textContent=trades.length;
 $("buy").disabled=!!position;$("sell").disabled=!!position;
 $("positionBox").classList.toggle("hidden",!position);
 if(position){const p=(position.side==="BUY"?price-position.entry:position.entry-price)*position.qty;
 $("side").textContent=position.side;$("entry").textContent=fmt(position.entry);$("unrealized").textContent="₹"+fmt(p);
 $("unrealized").style.color=p>=0?"#19b985":"#ed6471";}
 $("history").innerHTML=trades.length?trades.slice().reverse().map(t=>`<div class="trade"><span>${t.side} · ${fmt(t.entry)} → ${fmt(t.exit)}</span><b style="color:${t.pnl>=0?'#19b985':'#ed6471'}">${t.pnl>=0?'+':''}₹${fmt(t.pnl)}</b></div>`).join(""):'<div class="empty">No closed paper trades yet.</div>';
 save();
}
$("market").addEventListener("change",()=>{price=$("market").value==="NIFTY 50"?26024:59850;position=null;$("indexPrice").textContent=fmt(price);$("signal").textContent="Market changed · run scanner";render();});
$("scan").onclick=()=>{scans++;const buy=scans%2===1;$("signal").textContent=buy?"DEMO BUY SETUP · sample only":"DEMO SELL SETUP · sample only";$("signal").style.color=buy?"#19b985":"#ed6471";$("ema9").textContent=fmt(price+6);$("ema21").textContent=fmt(price-6);$("rsi").textContent=buy?"56":"44";$("vwap").textContent=fmt(price-9);};
function open(side){if(position)return;position={side,entry:price,qty:Number($("qty").value)};render();}
$("buy").onclick=()=>open("BUY");$("sell").onclick=()=>open("SELL");
$("up").onclick=()=>{price+=10;render();};$("down").onclick=()=>{price=Math.max(0,price-10);render();};
$("close").onclick=()=>{if(!position)return;const pnl=(position.side==="BUY"?price-position.entry:position.entry-price)*position.qty;realized+=pnl;trades.push({...position,exit:price,pnl});position=null;render();};
$("export").onclick=()=>{const rows=["side,quantity,entry,exit,pnl",...trades.map(t=>[t.side,t.qty,t.entry,t.exit,t.pnl].join(","))];const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.join("\n")],{type:"text/csv"}));a.download="intraday-quant-paper-trades.csv";a.click();URL.revokeObjectURL(a.href);};
$("backtest").onclick=()=>{$("backtestResult").textContent="Sample test only: no historical market data loaded. Connect a lawful historical data source before interpreting performance. No profitability claim is made.";};
load();$("indexPrice").textContent=fmt(price);render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
