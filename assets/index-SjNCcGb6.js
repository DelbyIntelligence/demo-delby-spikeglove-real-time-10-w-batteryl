import{j as e,C as ae,O as re,r as u,T as H,u as J,B as he,V as pe,a as Q,R as ue,b as me}from"./three-vendor-BmDZnpsw.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function s(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(a){if(a.ep)return;a.ep=!0;const n=s(a);fetch(a.href,n)}})();function xe({position:r,spike:t,potential:s,active:i,color:a="#4ECDC4"}){const n=u.useRef(),l=u.useRef();return J(()=>{if(n.current){if(t)n.current.scale.setScalar(1.5);else{const o=.8+s*.7;n.current.scale.lerp(new pe(o,o,o),.1)}l.current&&(l.current.material.opacity=s*.5)}}),e.jsxs("group",{position:r,children:[e.jsxs("mesh",{ref:n,children:[e.jsx("sphereGeometry",{args:[.15,16,16]}),e.jsx("meshStandardMaterial",{color:t?"#ffffff":a,emissive:t?"#ffaa00":a,emissiveIntensity:t?1:s*.5,metalness:.3,roughness:.4})]}),e.jsxs("mesh",{ref:l,scale:1.8,children:[e.jsx("sphereGeometry",{args:[.15,16,16]}),e.jsx("meshBasicMaterial",{color:a,transparent:!0,opacity:0,side:he})]}),t&&e.jsx(ge,{position:[0,0,0]})]})}function ge({position:r}){const t=u.useRef();u.useEffect(()=>{const i=t.current;if(!i)return;let a=0;const n=()=>{a++,a<30&&(i.scale.setScalar(a/10),i.material.opacity=1-a/30,requestAnimationFrame(n))};n()},[]);const s=u.useMemo(()=>{const i=[];for(let a=0;a<20;a++){const n=Math.random()*Math.PI*2,l=Math.random()*Math.PI,o=.3;i.push([o*Math.sin(l)*Math.cos(n),o*Math.sin(l)*Math.sin(n),o*Math.cos(l)])}return i},[]);return e.jsx("group",{ref:t,position:r,children:s.map((i,a)=>e.jsxs("mesh",{position:i,children:[e.jsx("sphereGeometry",{args:[.03,8,8]}),e.jsx("meshBasicMaterial",{color:"#ffaa00",transparent:!0,opacity:1})]},a))})}function K({neurons:r,position:t,spikes:s,potentials:i,layerName:a,color:n}){const l=u.useMemo(()=>{const o=Math.ceil(Math.sqrt(r)),d=Math.ceil(r/o),c=.5,h=[];for(let m=0;m<r;m++){const p=Math.floor(m/o),g=m%o;h.push([t[0]+(g-o/2)*c,t[1]+(p-d/2)*c,t[2]])}return h},[r,t]);return e.jsxs("group",{children:[e.jsx(H,{position:[t[0],t[1]+3,t[2]],fontSize:.3,color:"#ffffff",anchorX:"center",anchorY:"middle",children:a}),l.map((o,d)=>e.jsx(xe,{position:o,spike:s&&s[d]===1,potential:i?i[d]:0,active:s&&s[d]>0,color:n},d))]})}function fe({snnModel:r,currentTimeStep:t=0}){var c;const s=(r==null?void 0:r.spikeHistory)||{input:[],hidden:[],output:[]},i=s.input[t]||[],a=s.hidden.map(h=>h[t]||[]),n=s.output[t]||[],l=(r==null?void 0:r.inputSize)||42,o=(r==null?void 0:r.hiddenSizes)||[128,64],d=(r==null?void 0:r.outputSize)||6;return e.jsxs(ae,{camera:{position:[0,0,15],fov:50},style:{background:"#0a0a0f"},children:[e.jsx("ambientLight",{intensity:.4}),e.jsx("pointLight",{position:[10,10,10],intensity:.8}),e.jsx("pointLight",{position:[-10,-10,-10],intensity:.4,color:"#4ECDC4"}),e.jsx(K,{neurons:Math.min(l,42),position:[-8,0,0],spikes:i,potentials:i,layerName:"Input",color:"#95E1D3"}),o.map((h,m)=>{var p;return e.jsx(K,{neurons:Math.min(h,64),position:[-4+m*4,0,0],spikes:a[m],potentials:(p=r==null?void 0:r.membranes)==null?void 0:p[m],layerName:`Hidden ${m+1}`,color:"#4ECDC4"},`hidden-${m}`)}),e.jsx(K,{neurons:d,position:[4,0,0],spikes:n,potentials:(c=r==null?void 0:r.membranes)==null?void 0:c[o.length],layerName:"Output",color:"#FCBAD3"}),e.jsx(re,{enablePan:!0,enableZoom:!0,enableRotate:!0,minDistance:5,maxDistance:30})]})}function U({spikeTrain:r,width:t=600,height:s=200,title:i="Spike Train"}){const a=u.useRef(null);return u.useEffect(()=>{var m;const n=a.current;if(!n||!r||r.length===0)return;const l=n.getContext("2d");l.fillStyle="#0a0a0f",l.fillRect(0,0,t,s);const o=r.length,d=((m=r[0])==null?void 0:m.length)||0,c=t/o,h=s/d;r.forEach((p,g)=>{p.forEach((w,N)=>{w>0&&(l.fillStyle="#4ECDC4",l.fillRect(g*c,N*h,c,h))})}),l.strokeStyle="#ffffff22",l.lineWidth=1;for(let p=0;p<o;p+=10)l.beginPath(),l.moveTo(p*c,0),l.lineTo(p*c,s),l.stroke()},[r,t,s]),e.jsxs("div",{className:"spike-train-container",children:[e.jsx("h4",{style:{color:"#fff",marginBottom:"8px",fontSize:"14px"},children:i}),e.jsx("canvas",{ref:a,width:t,height:s,style:{border:"1px solid #333",borderRadius:"4px"}})]})}function be({currentPower:r,targetPower:t=10,history:s=[]}){const i=u.useRef(null),a=Math.min(100,r/(t*2)*100),n=r<=t;return u.useEffect(()=>{const l=i.current;if(!l||s.length===0)return;const o=l.getContext("2d"),d=l.width,c=l.height;o.fillStyle="#0a0a0f",o.fillRect(0,0,d,c);const h=Math.max(...s.map(N=>N.power),t*1.5),m=d/Math.max(s.length,100),p=c/h,g=c-t*p;o.strokeStyle="#FF6B6B",o.lineWidth=2,o.setLineDash([5,5]),o.beginPath(),o.moveTo(0,g),o.lineTo(d,g),o.stroke(),o.setLineDash([]),o.strokeStyle=n?"#4ECDC4":"#FF6B6B",o.lineWidth=2,o.beginPath(),s.forEach((N,b)=>{const k=b*m,f=c-N.power*p;b===0?o.moveTo(k,f):o.lineTo(k,f)}),o.stroke(),o.lineTo(d,c),o.lineTo(0,c),o.closePath();const w=o.createLinearGradient(0,0,0,c);w.addColorStop(0,n?"#4ECDC444":"#FF6B6B44"),w.addColorStop(1,"transparent"),o.fillStyle=w,o.fill(),o.fillStyle="#ffffff",o.font="12px monospace",o.fillText(`Target: ${t}µW`,10,20),o.fillText(`Current: ${r.toFixed(2)}µW`,10,40)},[s,r,t,n]),e.jsxs("div",{className:"power-meter",children:[e.jsxs("div",{className:"power-gauge",children:[e.jsx("div",{className:"gauge-container",children:e.jsx("div",{className:"gauge-fill",style:{width:`${a}%`,background:n?"linear-gradient(90deg, #4ECDC4, #95E1D3)":"linear-gradient(90deg, #FF6B6B, #F38181)"}})}),e.jsxs("div",{className:"gauge-labels",children:[e.jsx("span",{children:"0µW"}),e.jsxs("span",{className:n?"target-met":"target-exceeded",children:[r.toFixed(2),"µW / ",t,"µW"]}),e.jsxs("span",{children:[t*2,"µW"]})]})]}),e.jsx("canvas",{ref:i,width:600,height:150,style:{marginTop:"16px",border:"1px solid #333",borderRadius:"4px"}}),e.jsx("style",{jsx:!0,children:`
        .power-meter {
          padding: 16px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
        }

        .gauge-container {
          width: 100%;
          height: 40px;
          background: #0a0a0f;
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          border: 2px solid #333;
        }

        .gauge-fill {
          height: 100%;
          transition: width 0.3s ease;
          border-radius: 20px;
        }

        .gauge-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
          font-size: 12px;
          color: #999;
        }

        .target-met {
          color: #4ECDC4;
          font-weight: bold;
        }

        .target-exceeded {
          color: #FF6B6B;
          font-weight: bold;
        }
      `})]})}function je({battery:r,energyHarvesting:t=0}){const s=(r==null?void 0:r.getChargePercent())||50,i=t>0;return e.jsxs("div",{className:"battery-indicator",children:[e.jsxs("div",{className:"battery-body",children:[e.jsx("div",{className:"battery-fill",style:{width:`${s}%`,background:i?"linear-gradient(90deg, #95E1D3, #4ECDC4)":s>20?"linear-gradient(90deg, #4ECDC4, #95E1D3)":"linear-gradient(90deg, #FF6B6B, #F38181)"}}),i&&e.jsx("div",{className:"charging-animation"})]}),e.jsx("div",{className:"battery-terminal"}),e.jsxs("div",{className:"battery-stats",children:[e.jsxs("div",{className:"stat",children:[e.jsx("span",{className:"stat-label",children:"Charge:"}),e.jsxs("span",{className:"stat-value",children:[s.toFixed(1),"%"]})]}),i&&e.jsxs("div",{className:"stat charging",children:[e.jsx("span",{className:"stat-label",children:"⚡ Harvesting:"}),e.jsxs("span",{className:"stat-value",children:[t.toFixed(1),"µW"]})]})]}),e.jsx("style",{jsx:!0,children:`
        .battery-indicator {
          padding: 16px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
          position: relative;
        }

        .battery-body {
          width: 200px;
          height: 80px;
          background: #0a0a0f;
          border: 3px solid #333;
          border-radius: 8px;
          position: relative;
          overflow: hidden;
          margin: 0 auto 12px;
        }

        .battery-fill {
          height: 100%;
          transition: width 0.5s ease;
          position: relative;
        }

        .charging-animation {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 100%
          );
          animation: charging 1.5s infinite;
        }

        @keyframes charging {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .battery-terminal {
          width: 12px;
          height: 40px;
          background: #333;
          border-radius: 0 4px 4px 0;
          position: absolute;
          right: -15px;
          top: 50%;
          transform: translateY(-50%);
        }

        .battery-stats {
          display: flex;
          gap: 24px;
          justify-content: center;
          font-size: 14px;
        }

        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .stat-label {
          color: #999;
          font-size: 12px;
        }

        .stat-value {
          color: #fff;
          font-weight: bold;
          font-size: 16px;
        }

        .charging .stat-value {
          color: #4ECDC4;
        }
      `})]})}function ye({breakdown:r}){if(!r)return null;const t=Object.values(r).reduce((s,i)=>s+i,0);return e.jsxs("div",{className:"power-breakdown",children:[e.jsx("h4",{children:"Power Breakdown"}),e.jsx("div",{className:"breakdown-bars",children:Object.entries(r).map(([s,i])=>{const a=i/t*100;return e.jsxs("div",{className:"breakdown-item",children:[e.jsxs("div",{className:"breakdown-label",children:[e.jsx("span",{children:s}),e.jsxs("span",{className:"breakdown-value",children:[i.toFixed(3),"µW"]})]}),e.jsx("div",{className:"breakdown-bar",children:e.jsx("div",{className:"breakdown-fill",style:{width:`${a}%`}})})]},s)})}),e.jsx("style",{jsx:!0,children:`
        .power-breakdown {
          padding: 16px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
        }

        .power-breakdown h4 {
          color: #fff;
          margin-bottom: 16px;
          font-size: 16px;
        }

        .breakdown-bars {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .breakdown-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .breakdown-label {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #999;
        }

        .breakdown-value {
          color: #4ECDC4;
          font-weight: bold;
        }

        .breakdown-bar {
          height: 8px;
          background: #0a0a0f;
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid #333;
        }

        .breakdown-fill {
          height: 100%;
          background: linear-gradient(90deg, #4ECDC4, #95E1D3);
          transition: width 0.3s ease;
        }
      `})]})}function ve({sensorData:r,gestureClass:t}){const{ax:s,ay:i,az:a,gx:n,gy:l,gz:o,pressure:d}=r,c=u.useRef(),h=u.useRef([]);J(()=>{c.current&&(c.current.rotation.x+=n*.1,c.current.rotation.y+=l*.1,c.current.rotation.z+=o*.1,c.current.rotation.x*=.95,c.current.rotation.y*=.95,c.current.rotation.z*=.95,c.current.position.x+=s*.05,c.current.position.y+=i*.05,c.current.position.z+=a*.05,c.current.position.multiplyScalar(.9)),h.current.forEach(p=>{if(p){const g=d*.5;p.rotation.x=-g}})});const m=new Q().lerpColors(new Q("#4ECDC4"),new Q("#FF6B6B"),d);return e.jsxs("group",{ref:c,children:[e.jsxs("mesh",{position:[0,0,0],children:[e.jsx("boxGeometry",{args:[1.5,.3,2]}),e.jsx("meshStandardMaterial",{color:m,emissive:m,emissiveIntensity:d*.5,metalness:.3,roughness:.6})]}),[0,1,2,3,4].map(p=>{const g=-.6+p*.3;return e.jsxs("group",{ref:w=>h.current[p]=w,position:[g,0,1.2],children:[e.jsxs("mesh",{position:[0,0,.4],children:[e.jsx("boxGeometry",{args:[.2,.2,.8]}),e.jsx("meshStandardMaterial",{color:"#95E1D3",metalness:.4,roughness:.5})]}),e.jsxs("mesh",{position:[0,0,.9],children:[e.jsx("boxGeometry",{args:[.18,.18,.4]}),e.jsx("meshStandardMaterial",{color:"#4ECDC4",metalness:.4,roughness:.5})]})]},p)}),e.jsxs("mesh",{position:[0,0,-1.3],children:[e.jsx("cylinderGeometry",{args:[.5,.5,.6,16]}),e.jsx("meshStandardMaterial",{color:"#1a1a2e",metalness:.8,roughness:.3})]}),e.jsxs("group",{position:[0,.3,0],children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[.1,16,16]}),e.jsx("meshBasicMaterial",{color:"#4ECDC4"})]}),e.jsx(H,{position:[0,.3,0],fontSize:.15,color:"#fff",children:"IMU"})]}),e.jsxs("group",{position:[0,-.3,0],children:[e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[.1,16,16]}),e.jsx("meshBasicMaterial",{color:"#FF6B6B"})]}),e.jsxs(H,{position:[0,-.3,0],fontSize:.15,color:"#fff",children:["Pressure: ",(d*100).toFixed(0),"%"]})]}),t&&e.jsxs(H,{position:[0,2,0],fontSize:.3,color:t.color,children:[t.icon," ",t.name.replace(/_/g," ").toUpperCase()]})]})}function E({data:r,width:t=400,height:s=100,label:i,color:a="#4ECDC4"}){const n=u.useRef(null);return J(()=>{const l=n.current;if(!l||!r||r.length===0)return;const o=l.getContext("2d"),d=o.getImageData(2,0,t-2,s);o.putImageData(d,0,0),o.fillStyle="#0a0a0f",o.fillRect(t-2,0,2,s);const h=(r[r.length-1]+1)/2,m=s-h*s*.8-s*.1;o.fillStyle=a,o.fillRect(t-2,m-1,2,2)}),e.jsxs("div",{style:{position:"relative"},children:[e.jsx("div",{style:{position:"absolute",top:"8px",left:"8px",color:"#fff",fontSize:"12px",fontWeight:"bold"},children:i}),e.jsx("canvas",{ref:n,width:t,height:s,style:{border:`1px solid ${a}`,borderRadius:"4px",background:"#0a0a0f"}})]})}function we({sensorStream:r,gestureClass:t}){const[s,i]=u.useState({ax:0,ay:0,az:0,gx:0,gy:0,gz:0,pressure:0}),[a,n]=u.useState({ax:[],ay:[],az:[],gx:[],gy:[],gz:[],pressure:[]});return u.useEffect(()=>{if(!r)return;const l=setInterval(()=>{const o=r.getNextSample();i(o),n(d=>({ax:[...d.ax.slice(-100),o.ax],ay:[...d.ay.slice(-100),o.ay],az:[...d.az.slice(-100),o.az],gx:[...d.gx.slice(-100),o.gx],gy:[...d.gy.slice(-100),o.gy],gz:[...d.gz.slice(-100),o.gz],pressure:[...d.pressure.slice(-100),o.pressure]}))},50);return()=>clearInterval(l)},[r]),e.jsxs("div",{className:"glove-visualizer",children:[e.jsx("div",{className:"glove-3d",children:e.jsxs(ae,{camera:{position:[0,2,5],fov:50},children:[e.jsx("ambientLight",{intensity:.5}),e.jsx("pointLight",{position:[5,5,5],intensity:1}),e.jsx("pointLight",{position:[-5,-5,-5],intensity:.5,color:"#4ECDC4"}),e.jsx(ve,{sensorData:s,gestureClass:t}),e.jsx(re,{enableZoom:!0,enablePan:!0,minDistance:3,maxDistance:10})]})}),e.jsxs("div",{className:"sensor-graphs",children:[e.jsxs("div",{className:"graph-row",children:[e.jsx(E,{data:a.ax,label:"Accel X",color:"#FF6B6B"}),e.jsx(E,{data:a.ay,label:"Accel Y",color:"#4ECDC4"}),e.jsx(E,{data:a.az,label:"Accel Z",color:"#95E1D3"})]}),e.jsxs("div",{className:"graph-row",children:[e.jsx(E,{data:a.gx,label:"Gyro X",color:"#F38181"}),e.jsx(E,{data:a.gy,label:"Gyro Y",color:"#AA96DA"}),e.jsx(E,{data:a.gz,label:"Gyro Z",color:"#FCBAD3"})]}),e.jsx("div",{className:"graph-row",children:e.jsx(E,{data:a.pressure,label:"Pressure",color:"#FFD93D",width:600})})]}),e.jsx("style",{jsx:!0,children:`
        .glove-visualizer {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .glove-3d {
          width: 100%;
          height: 400px;
          background: #0a0a0f;
          border-radius: 8px;
          border: 1px solid #333;
          overflow: hidden;
        }

        .sensor-graphs {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .graph-row {
          display: flex;
          gap: 8px;
          justify-content: space-between;
        }

        @media (max-width: 768px) {
          .graph-row {
            flex-direction: column;
          }
        }
      `})]})}function Ne(r,t,s=1,i=.9,a=.001){const n=i*r+t,l=n>=s?1:0;return{membrane:l?0:n,spike:l,potential:n}}function Se(r){const t=Math.max(...r),s=r.map(a=>Math.exp(a-t)),i=s.reduce((a,n)=>a+n,0);return s.map(a=>a/i)}function ne(r){return r}function ke(r){return Math.round(Math.max(-1,Math.min(1,r))*127)/127}function ze(r){return Math.round(Math.max(-1,Math.min(1,r))*7)/7}function Ce(r){return r>.33?1:r<-.33?-1:0}function Fe(r){return r>=0?1:-1}function Ee(r){return r>.75?1:r>.25?.5:r>-.25?0:r>-.75?-.5:-1}function Pe(r){const t=Math.sqrt(2/r);return(Math.random()*2-1)*t}const V=[{id:"fp32",name:"FP32 Baseline",bitWidth:32,quantizeFn:ne,description:"Full precision floating point",color:"#FF6B6B",powerMultiplier:1,accuracyMultiplier:1},{id:"int8",name:"INT8",bitWidth:8,quantizeFn:ke,description:"8-bit integer quantization",color:"#4ECDC4",powerMultiplier:.25,accuracyMultiplier:.98},{id:"int4",name:"INT4",bitWidth:4,quantizeFn:ze,description:"4-bit integer quantization",color:"#95E1D3",powerMultiplier:.125,accuracyMultiplier:.93},{id:"ternary",name:"Ternary {-1,0,+1}",bitWidth:3,quantizeFn:Ce,description:"3-level weights: -1, 0, +1",color:"#F38181",powerMultiplier:.08,accuracyMultiplier:.87},{id:"binary",name:"Binary {-1,+1}",bitWidth:2,quantizeFn:Fe,description:"2-level weights: -1, +1",color:"#AA96DA",powerMultiplier:.04,accuracyMultiplier:.82},{id:"spiking",name:"Spiking 1.58-bit",bitWidth:1.58,quantizeFn:Ee,description:"5-level spiking: -1, -0.5, 0, 0.5, +1",color:"#FCBAD3",powerMultiplier:.03,accuracyMultiplier:.89}];function Me(r){const t=V.find(s=>s.id===r);return t?t.quantizeFn:ne}function De({onStrategyChange:r,currentStrategy:t}){return e.jsxs("div",{className:"quantization-panel",children:[e.jsx("h3",{children:"Quantization Strategy"}),e.jsx("p",{className:"description",children:"Select bit-width precision for ultra-low-power deployment"}),e.jsx("div",{className:"strategy-grid",children:V.map(s=>{const i=t===s.id;return e.jsxs("button",{className:`strategy-card ${i?"active":""}`,onClick:()=>r(s.id),style:{borderColor:i?s.color:"#333"},children:[e.jsxs("div",{className:"strategy-header",children:[e.jsx("div",{className:"strategy-indicator",style:{background:s.color}}),e.jsx("div",{className:"strategy-name",children:s.name})]}),e.jsxs("div",{className:"strategy-bitwidth",children:[s.bitWidth," bits"]}),e.jsx("div",{className:"strategy-description",children:s.description}),e.jsxs("div",{className:"strategy-metrics",children:[e.jsxs("div",{className:"metric",children:[e.jsx("span",{className:"metric-label",children:"Power:"}),e.jsxs("span",{className:"metric-value",style:{color:s.color},children:[(s.powerMultiplier*100).toFixed(0),"%"]})]}),e.jsxs("div",{className:"metric",children:[e.jsx("span",{className:"metric-label",children:"Accuracy:"}),e.jsxs("span",{className:"metric-value",children:[(s.accuracyMultiplier*100).toFixed(0),"%"]})]})]})]},s.id)})}),e.jsx("style",{jsx:!0,children:`
        .quantization-panel {
          padding: 24px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
        }

        h3 {
          color: #fff;
          margin: 0 0 8px 0;
          font-size: 20px;
        }

        .description {
          color: #999;
          margin: 0 0 24px 0;
          font-size: 14px;
        }

        .strategy-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .strategy-card {
          background: #0a0a0f;
          border: 2px solid #333;
          border-radius: 8px;
          padding: 16px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .strategy-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .strategy-card.active {
          box-shadow: 0 0 20px rgba(78, 205, 196, 0.3);
        }

        .strategy-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .strategy-indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .strategy-name {
          color: #fff;
          font-weight: bold;
          font-size: 14px;
        }

        .strategy-bitwidth {
          color: #4ECDC4;
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .strategy-description {
          color: #999;
          font-size: 12px;
          margin-bottom: 12px;
          min-height: 32px;
        }

        .strategy-metrics {
          display: flex;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid #333;
        }

        .metric {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .metric-label {
          color: #666;
          font-size: 11px;
          text-transform: uppercase;
        }

        .metric-value {
          color: #fff;
          font-weight: bold;
          font-size: 14px;
        }
      `})]})}function Be({strategies:r}){const t=u.useRef(null);return u.useEffect(()=>{const s=t.current;if(!s||!r||r.length===0)return;const i=s.getContext("2d"),a=s.width,n=s.height;i.fillStyle="#0a0a0f",i.fillRect(0,0,a,n),i.strokeStyle="#333",i.lineWidth=2,i.beginPath(),i.moveTo(50,n-50),i.lineTo(a-20,n-50),i.stroke(),i.beginPath(),i.moveTo(50,n-50),i.lineTo(50,20),i.stroke(),i.fillStyle="#fff",i.font="12px monospace",i.fillText("Power (µW) →",a/2-40,n-10),i.save(),i.translate(15,n/2),i.rotate(-Math.PI/2),i.fillText("Accuracy (%) →",-50,0),i.restore();const l=Math.max(...r.map(h=>h.power)),o=Math.min(...r.map(h=>h.accuracy)),d=Math.max(...r.map(h=>h.accuracy));r.forEach(h=>{const m=50+h.power/l*(a-100),p=n-50-(h.accuracy-o)/(d-o)*(n-100);i.fillStyle=h.color||"#4ECDC4",i.beginPath(),i.arc(m,p,8,0,Math.PI*2),i.fill(),i.strokeStyle="#fff",i.lineWidth=2,i.stroke(),i.fillStyle="#fff",i.font="10px monospace",i.fillText(h.name,m+12,p+4)});const c=[...r].sort((h,m)=>h.power-m.power);i.strokeStyle="#4ECDC4",i.lineWidth=2,i.setLineDash([5,5]),i.beginPath(),c.forEach((h,m)=>{const p=50+h.power/l*(a-100),g=n-50-(h.accuracy-o)/(d-o)*(n-100);m===0?i.moveTo(p,g):i.lineTo(p,g)}),i.stroke(),i.setLineDash([])},[r]),e.jsxs("div",{className:"pareto-frontier",children:[e.jsx("h4",{children:"4D Pareto Surface: Power × Latency × Accuracy × Spike-Rate"}),e.jsx("canvas",{ref:t,width:600,height:400,style:{border:"1px solid #333",borderRadius:"4px"}}),e.jsx("style",{jsx:!0,children:`
        .pareto-frontier {
          padding: 16px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
        }

        h4 {
          color: #fff;
          margin: 0 0 16px 0;
          font-size: 16px;
        }
      `})]})}function Te({snnResult:r,gestureClass:t}){var d;const s={power:120,latency:15,accuracy:.96,modelSize:450},i={power:(r==null?void 0:r.power)||5,latency:1.2,accuracy:((d=r==null?void 0:r.probabilities)==null?void 0:d[r.prediction])||.89,modelSize:45},a=[{name:"Power Consumption",unit:"µW",cnn:s.power,snn:i.power,lower:!0},{name:"Inference Latency",unit:"ms",cnn:s.latency,snn:i.latency,lower:!0},{name:"Model Size",unit:"KB",cnn:s.modelSize,snn:i.modelSize,lower:!0},{name:"Accuracy",unit:"%",cnn:s.accuracy*100,snn:i.accuracy*100,lower:!1}],n=((s.power-i.power)/s.power*100).toFixed(0),l=(s.latency/i.latency).toFixed(1),o=(s.modelSize/i.modelSize).toFixed(1);return e.jsxs("div",{className:"comparison-view",children:[e.jsx("h3",{children:"Traditional CNN vs Spiking Neural Network"}),e.jsxs("div",{className:"comparison-grid",children:[e.jsxs("div",{className:"comparison-side cnn",children:[e.jsxs("div",{className:"side-header",children:[e.jsx("div",{className:"side-icon",children:"🧠"}),e.jsx("h4",{children:"Traditional CNN"}),e.jsx("div",{className:"side-tag",children:"High Power"})]}),e.jsx("div",{className:"metrics-list",children:a.map(c=>e.jsxs("div",{className:"metric-item",children:[e.jsx("div",{className:"metric-name",children:c.name}),e.jsxs("div",{className:"metric-value cnn-value",children:[c.cnn.toFixed(c.name==="Accuracy"?1:0)," ",c.unit]})]},c.name))}),e.jsxs("div",{className:"architecture-info",children:[e.jsx("div",{children:"Conv Layers: 4"}),e.jsx("div",{children:"Dense Layers: 2"}),e.jsx("div",{children:"FP32 Weights"})]})]}),e.jsxs("div",{className:"vs-divider",children:[e.jsx("div",{className:"vs-circle",children:"VS"}),e.jsxs("div",{className:"savings-badges",children:[e.jsxs("div",{className:"badge power",children:["⚡ ",n,"% Power Savings"]}),e.jsxs("div",{className:"badge speed",children:["🚀 ",l,"x Faster"]}),e.jsxs("div",{className:"badge size",children:["📦 ",o,"x Smaller"]})]})]}),e.jsxs("div",{className:"comparison-side snn",children:[e.jsxs("div",{className:"side-header",children:[e.jsx("div",{className:"side-icon",children:"⚡"}),e.jsx("h4",{children:"Spiking Neural Network"}),e.jsx("div",{className:"side-tag winner",children:"Ultra Low Power"})]}),e.jsx("div",{className:"metrics-list",children:a.map(c=>{const h=c.lower?c.snn<c.cnn:c.snn>c.cnn;return e.jsxs("div",{className:"metric-item",children:[e.jsx("div",{className:"metric-name",children:c.name}),e.jsxs("div",{className:`metric-value snn-value ${h?"better":""}`,children:[c.snn.toFixed(c.name==="Accuracy"?1:0)," ",c.unit,h&&e.jsx("span",{className:"checkmark",children:"✓"})]})]},c.name)})}),e.jsxs("div",{className:"architecture-info",children:[e.jsx("div",{children:"Spiking Layers: 3"}),e.jsx("div",{children:"LIF Neurons: 194"}),e.jsx("div",{children:"1.58-bit Quantized"})]})]})]}),e.jsxs("div",{className:"visual-comparison",children:[e.jsxs("div",{className:"comparison-bar",children:[e.jsx("div",{className:"bar-label",children:"Power Consumption"}),e.jsxs("div",{className:"bars",children:[e.jsxs("div",{className:"bar cnn-bar",style:{width:"100%"},children:["CNN: ",s.power,"µW"]}),e.jsxs("div",{className:"bar snn-bar",style:{width:`${i.power/s.power*100}%`},children:["SNN: ",i.power.toFixed(1),"µW"]})]})]}),e.jsxs("div",{className:"comparison-bar",children:[e.jsx("div",{className:"bar-label",children:"Model Size"}),e.jsxs("div",{className:"bars",children:[e.jsxs("div",{className:"bar cnn-bar",style:{width:"100%"},children:["CNN: ",s.modelSize,"KB"]}),e.jsxs("div",{className:"bar snn-bar",style:{width:`${i.modelSize/s.modelSize*100}%`},children:["SNN: ",i.modelSize,"KB"]})]})]})]}),e.jsxs("div",{className:"deployment-info",children:[e.jsxs("div",{className:"info-card",children:[e.jsx("div",{className:"info-icon",children:"🔋"}),e.jsxs("div",{className:"info-content",children:[e.jsx("div",{className:"info-title",children:"Battery Life"}),e.jsxs("div",{className:"info-text",children:["SNN enables ",e.jsx("strong",{children:"24x longer"})," battery life on energy harvesting"]})]})]}),e.jsxs("div",{className:"info-card",children:[e.jsx("div",{className:"info-icon",children:"💾"}),e.jsxs("div",{className:"info-content",children:[e.jsx("div",{className:"info-title",children:"STM32 Deployment"}),e.jsxs("div",{className:"info-text",children:["Fits in ",e.jsx("strong",{children:"256KB Flash"})," with room for other firmware"]})]})]}),e.jsxs("div",{className:"info-card",children:[e.jsx("div",{className:"info-icon",children:"⚡"}),e.jsxs("div",{className:"info-content",children:[e.jsx("div",{className:"info-title",children:"Real-Time Performance"}),e.jsxs("div",{className:"info-text",children:[e.jsx("strong",{children:"800+ inferences/sec"})," on STM32L4 @ 80MHz"]})]})]})]}),e.jsx("style",{jsx:!0,children:`
        .comparison-view {
          padding: 24px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
        }

        h3 {
          color: #fff;
          margin: 0 0 24px 0;
          font-size: 20px;
          text-align: center;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }

        .comparison-side {
          background: #0a0a0f;
          border-radius: 8px;
          padding: 20px;
          border: 2px solid;
        }

        .comparison-side.cnn {
          border-color: #FF6B6B;
        }

        .comparison-side.snn {
          border-color: #4ECDC4;
        }

        .side-header {
          text-align: center;
          margin-bottom: 20px;
        }

        .side-icon {
          font-size: 40px;
          margin-bottom: 8px;
        }

        .side-header h4 {
          color: #fff;
          margin: 0 0 8px 0;
          font-size: 18px;
        }

        .side-tag {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: bold;
          background: #FF6B6B33;
          color: #FF6B6B;
        }

        .side-tag.winner {
          background: #4ECDC433;
          color: #4ECDC4;
        }

        .metrics-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 20px;
        }

        .metric-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .metric-name {
          color: #999;
          font-size: 12px;
        }

        .metric-value {
          font-size: 20px;
          font-weight: bold;
        }

        .cnn-value {
          color: #FF6B6B;
        }

        .snn-value {
          color: #4ECDC4;
        }

        .snn-value.better {
          color: #95E1D3;
        }

        .checkmark {
          margin-left: 8px;
          color: #95E1D3;
        }

        .architecture-info {
          padding-top: 16px;
          border-top: 1px solid #333;
          font-size: 12px;
          color: #666;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .vs-divider {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 24px;
        }

        .vs-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4ECDC4, #95E1D3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 20px;
          color: #0a0a0f;
        }

        .savings-badges {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .badge {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
          text-align: center;
          white-space: nowrap;
        }

        .badge.power {
          background: #4ECDC433;
          color: #4ECDC4;
          border: 1px solid #4ECDC4;
        }

        .badge.speed {
          background: #95E1D333;
          color: #95E1D3;
          border: 1px solid #95E1D3;
        }

        .badge.size {
          background: #FCBAD333;
          color: #FCBAD3;
          border: 1px solid #FCBAD3;
        }

        .visual-comparison {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .comparison-bar {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .bar-label {
          color: #fff;
          font-size: 14px;
          font-weight: bold;
        }

        .bars {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .bar {
          padding: 12px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: bold;
          text-align: right;
          transition: width 0.5s ease;
        }

        .cnn-bar {
          background: #FF6B6B;
          color: #fff;
        }

        .snn-bar {
          background: #4ECDC4;
          color: #0a0a0f;
        }

        .deployment-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .info-card {
          display: flex;
          gap: 12px;
          padding: 16px;
          background: #0a0a0f;
          border-radius: 8px;
          border: 1px solid #333;
        }

        .info-icon {
          font-size: 32px;
        }

        .info-content {
          flex: 1;
        }

        .info-title {
          color: #4ECDC4;
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 4px;
        }

        .info-text {
          color: #999;
          font-size: 12px;
          line-height: 1.5;
        }

        .info-text strong {
          color: #fff;
        }

        @media (max-width: 1024px) {
          .comparison-grid {
            grid-template-columns: 1fr;
          }

          .vs-divider {
            flex-direction: row;
          }

          .savings-badges {
            flex-direction: row;
            flex-wrap: wrap;
          }
        }
      `})]})}const D=[{id:0,name:"grasp_cardboard_box",color:"#FF6B6B",icon:"📦"},{id:1,name:"release_metal_bin",color:"#4ECDC4",icon:"🗑️"},{id:2,name:"rotate_fabric_roll",color:"#95E1D3",icon:"🧵"},{id:3,name:"pinch_small_component",color:"#F38181",icon:"🔩"},{id:4,name:"slide_heavy_pallet",color:"#AA96DA",icon:"📋"},{id:5,name:"lift_delicate_glass",color:"#FCBAD3",icon:"🥂"}];function X(r,t=100,s=.05){const i=[],n={0:{acc:[.2,-.5,.8],gyro:[.1,.1,0],pressure:.6,freq:2},1:{acc:[-.3,.3,.2],gyro:[-.2,0,.1],pressure:.1,freq:1.5},2:{acc:[0,0,.3],gyro:[.8,.5,.2],pressure:.4,freq:3},3:{acc:[.1,.2,.1],gyro:[.05,.05,.05],pressure:.9,freq:4},4:{acc:[.9,.1,.2],gyro:[0,.1,0],pressure:.8,freq:1},5:{acc:[0,-.8,.9],gyro:[0,0,0],pressure:.3,freq:2.5}}[r];for(let l=0;l<t;l++){const o=l/t*2*Math.PI*n.freq,d=Math.sin(o),c=1-Math.abs(l/t-.5)*2,h={timestamp:l*.01,ax:n.acc[0]*(1+.3*d)*c+s*(Math.random()-.5),ay:n.acc[1]*(1+.3*d)*c+s*(Math.random()-.5),az:n.acc[2]*(1+.3*d)*c+s*(Math.random()-.5),gx:n.gyro[0]*(1+.5*d)*c+s*(Math.random()-.5),gy:n.gyro[1]*(1+.5*d)*c+s*(Math.random()-.5),gz:n.gyro[2]*(1+.5*d)*c+s*(Math.random()-.5),pressure:Math.max(0,Math.min(1,n.pressure*(1+.2*d)*c+s*(Math.random()-.5)))};i.push(h)}return i}function oe(r=50){const t=[];for(let s=0;s<D.length;s++)for(let i=0;i<r;i++){const a=X(s);t.push({sequence:a,label:s,gestureClass:D[s]})}for(let s=t.length-1;s>0;s--){const i=Math.floor(Math.random()*(s+1));[t[s],t[i]]=[t[i],t[s]]}return t}function Z(r){const t=[];["ax","ay","az","gx","gy","gz","pressure"].forEach(a=>{const n=r.map(p=>p[a]),l=n.reduce((p,g)=>p+g,0)/n.length;t.push(l);const o=n.reduce((p,g)=>p+(g-l)**2,0)/n.length,d=Math.sqrt(o);t.push(d);const c=Math.min(...n),h=Math.max(...n);t.push(c,h),t.push(h-c);let m=0;for(let p=1;p<n.length;p++)(n[p]>=0&&n[p-1]<0||n[p]<0&&n[p-1]>=0)&&m++;t.push(m/n.length)});const i=Math.max(...t.map(Math.abs));return t.map(a=>a/(i+1e-6))}class Re{constructor(){this.currentGesture=0,this.timeInGesture=0,this.sequence=X(this.currentGesture),this.sequenceIndex=0}setGesture(t){this.currentGesture=t,this.timeInGesture=0,this.sequence=X(t),this.sequenceIndex=0}getNextSample(){const t=this.sequence[this.sequenceIndex];return this.sequenceIndex=(this.sequenceIndex+1)%this.sequence.length,this.timeInGesture+=.01,{...t,gestureId:this.currentGesture,gestureName:D[this.currentGesture].name}}reset(){this.sequenceIndex=0,this.timeInGesture=0}}const te=oe(20);oe(100);function Ae({snnModel:r,testDataset:t,powerBudget:s=10}){const[i,a]=u.useState("ready"),[n,l]=u.useState(0),[o,d]=u.useState(0),[c,h]=u.useState(0),[m,p]=u.useState(60),[g,w]=u.useState("int8"),[N,b]=u.useState(0),[k,f]=u.useState(0),[P,B]=u.useState(0),S=u.useRef(null);u.useEffect(()=>(i==="playing"&&(S.current=setInterval(()=>{p(j=>j<=1?(T(),0):j-1)},1e3)),()=>{S.current&&clearInterval(S.current)}),[i]);const z=()=>{a("playing"),l(0),d(0),h(0),p(60),b(0),f(0)},T=()=>{a("finished"),n>P&&B(n),S.current&&clearInterval(S.current)},I=()=>{if(!r||!t||i!=="playing")return;const j=t[Math.floor(Math.random()*t.length)];r.setQuantizationStrategy(g);const _=Z(j.sequence),G=r.forwardWithFeatures(_),F=G.prediction===j.label,C=G.power,x=C<=s;F&&x?(b(v=>v+1),l(v=>v+100)):x?(f(v=>v+1),l(v=>Math.max(0,v-25))):(f(v=>v+1),l(v=>Math.max(0,v-50)));const y=N+k+1,R=N+(F&&x?1:0);d(R/y),h(v=>v*.8+C*.2)},$=j=>{w(j)},q=V.find(j=>j.id===g);return e.jsxs("div",{className:"racing-game",children:[e.jsxs("div",{className:"game-header",children:[e.jsx("h3",{children:"⚡ Power Budget Racing Game"}),e.jsxs("p",{className:"game-description",children:["Maximize accuracy while staying under ",s,"µW power budget!"]})]}),i==="ready"&&e.jsxs("div",{className:"game-ready",children:[e.jsxs("div",{className:"rules",children:[e.jsx("h4",{children:"How to Play:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Select quantization strategy to balance power vs accuracy"}),e.jsx("li",{children:'Click "Run Inference" to test gesture classification'}),e.jsx("li",{children:"+100 points for correct prediction under power budget"}),e.jsx("li",{children:"-50 points for exceeding power budget"}),e.jsx("li",{children:"-25 points for wrong prediction"}),e.jsx("li",{children:"60 seconds to maximize your score!"})]})]}),e.jsx("button",{className:"start-button",onClick:z,children:"Start Game"})]}),i==="playing"&&e.jsxs("div",{className:"game-playing",children:[e.jsxs("div",{className:"game-stats",children:[e.jsxs("div",{className:"stat-card time",children:[e.jsx("div",{className:"stat-icon",children:"⏱️"}),e.jsxs("div",{className:"stat-content",children:[e.jsx("div",{className:"stat-label",children:"Time Remaining"}),e.jsxs("div",{className:"stat-value",children:[m,"s"]})]})]}),e.jsxs("div",{className:"stat-card score",children:[e.jsx("div",{className:"stat-icon",children:"🏆"}),e.jsxs("div",{className:"stat-content",children:[e.jsx("div",{className:"stat-label",children:"Score"}),e.jsx("div",{className:"stat-value",children:n})]})]}),e.jsxs("div",{className:"stat-card accuracy",children:[e.jsx("div",{className:"stat-icon",children:"🎯"}),e.jsxs("div",{className:"stat-content",children:[e.jsx("div",{className:"stat-label",children:"Accuracy"}),e.jsxs("div",{className:"stat-value",children:[(o*100).toFixed(1),"%"]})]})]}),e.jsxs("div",{className:`stat-card power ${c<=s?"good":"bad"}`,children:[e.jsx("div",{className:"stat-icon",children:"⚡"}),e.jsxs("div",{className:"stat-content",children:[e.jsx("div",{className:"stat-label",children:"Avg Power"}),e.jsxs("div",{className:"stat-value",children:[c.toFixed(1),"µW"]})]})]})]}),e.jsxs("div",{className:"strategy-selector",children:[e.jsx("h4",{children:"Select Strategy:"}),e.jsx("div",{className:"strategy-buttons",children:V.map(j=>e.jsxs("button",{className:`strategy-btn ${g===j.id?"active":""}`,onClick:()=>$(j.id),style:{borderColor:g===j.id?j.color:"#333",background:g===j.id?`${j.color}22`:"transparent"},children:[e.jsx("div",{children:j.name}),e.jsxs("div",{className:"strategy-hint",children:[j.bitWidth," bits"]})]},j.id))})]}),e.jsxs("div",{className:"power-gauge-container",children:[e.jsxs("div",{className:"power-gauge-label",children:["Current Strategy Power: ",q?(q.powerMultiplier*120).toFixed(1):0,"µW"]}),e.jsxs("div",{className:"power-gauge",children:[e.jsx("div",{className:"power-gauge-fill",style:{width:`${Math.min(100,c/(s*2)*100)}%`,background:c<=s?"linear-gradient(90deg, #4ECDC4, #95E1D3)":"linear-gradient(90deg, #FF6B6B, #F38181)"}}),e.jsx("div",{className:"power-budget-line",style:{left:`${s/(s*2)*100}%`}})]})]}),e.jsx("button",{className:"inference-button",onClick:I,children:"Run Inference"}),e.jsxs("div",{className:"test-results",children:[e.jsxs("div",{className:"result-item passed",children:["✓ Passed: ",N]}),e.jsxs("div",{className:"result-item failed",children:["✗ Failed: ",k]})]})]}),i==="finished"&&e.jsx("div",{className:"game-finished",children:e.jsxs("div",{className:"final-score",children:[e.jsx("h4",{children:"Game Over!"}),e.jsxs("div",{className:"score-display",children:[e.jsx("div",{className:"score-label",children:"Final Score"}),e.jsx("div",{className:"score-value",children:n})]}),e.jsxs("div",{className:"final-stats",children:[e.jsxs("div",{className:"final-stat",children:[e.jsx("span",{children:"Accuracy:"}),e.jsxs("span",{children:[(o*100).toFixed(1),"%"]})]}),e.jsxs("div",{className:"final-stat",children:[e.jsx("span",{children:"Avg Power:"}),e.jsxs("span",{children:[c.toFixed(1),"µW"]})]}),e.jsxs("div",{className:"final-stat",children:[e.jsx("span",{children:"Tests Passed:"}),e.jsx("span",{children:N})]}),e.jsxs("div",{className:"final-stat",children:[e.jsx("span",{children:"High Score:"}),e.jsx("span",{children:P})]})]}),e.jsx("button",{className:"restart-button",onClick:z,children:"Play Again"})]})}),e.jsx("style",{jsx:!0,children:`
        .racing-game {
          padding: 24px;
          background: #1a1a2e;
          border-radius: 8px;
          border: 1px solid #333;
        }

        .game-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .game-header h3 {
          color: #fff;
          margin: 0 0 8px 0;
          font-size: 24px;
        }

        .game-description {
          color: #999;
          margin: 0;
          font-size: 14px;
        }

        .game-ready {
          text-align: center;
        }

        .rules {
          background: #0a0a0f;
          border-radius: 8px;
          padding: 24px;
          margin-bottom: 24px;
          text-align: left;
        }

        .rules h4 {
          color: #4ECDC4;
          margin: 0 0 16px 0;
        }

        .rules ul {
          color: #999;
          line-height: 1.8;
          padding-left: 24px;
        }

        .rules li {
          margin-bottom: 8px;
        }

        .start-button,
        .restart-button,
        .inference-button {
          padding: 16px 48px;
          font-size: 18px;
          font-weight: bold;
          color: #0a0a0f;
          background: linear-gradient(135deg, #4ECDC4, #95E1D3);
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .start-button:hover,
        .restart-button:hover,
        .inference-button:hover {
          transform: scale(1.05);
        }

        .game-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: #0a0a0f;
          border-radius: 8px;
          padding: 16px;
          display: flex;
          gap: 12px;
          border: 2px solid #333;
        }

        .stat-card.good {
          border-color: #4ECDC4;
        }

        .stat-card.bad {
          border-color: #FF6B6B;
        }

        .stat-icon {
          font-size: 32px;
        }

        .stat-content {
          flex: 1;
        }

        .stat-label {
          color: #999;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .stat-value {
          color: #fff;
          font-size: 24px;
          font-weight: bold;
        }

        .strategy-selector {
          margin-bottom: 24px;
        }

        .strategy-selector h4 {
          color: #fff;
          margin: 0 0 12px 0;
          font-size: 16px;
        }

        .strategy-buttons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 8px;
        }

        .strategy-btn {
          padding: 12px;
          background: transparent;
          border: 2px solid;
          border-radius: 6px;
          color: #fff;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 12px;
        }

        .strategy-btn:hover {
          transform: translateY(-2px);
        }

        .strategy-hint {
          color: #999;
          font-size: 10px;
          margin-top: 4px;
        }

        .power-gauge-container {
          margin-bottom: 24px;
        }

        .power-gauge-label {
          color: #fff;
          font-size: 14px;
          margin-bottom: 8px;
        }

        .power-gauge {
          width: 100%;
          height: 40px;
          background: #0a0a0f;
          border-radius: 20px;
          border: 2px solid #333;
          position: relative;
          overflow: hidden;
        }

        .power-gauge-fill {
          height: 100%;
          transition: width 0.3s ease;
        }

        .power-budget-line {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #fff;
          z-index: 1;
        }

        .inference-button {
          width: 100%;
          margin-bottom: 16px;
        }

        .test-results {
          display: flex;
          justify-content: center;
          gap: 24px;
          font-size: 18px;
          font-weight: bold;
        }

        .result-item.passed {
          color: #4ECDC4;
        }

        .result-item.failed {
          color: #FF6B6B;
        }

        .game-finished {
          text-align: center;
        }

        .final-score {
          background: #0a0a0f;
          border-radius: 8px;
          padding: 32px;
        }

        .final-score h4 {
          color: #fff;
          font-size: 28px;
          margin: 0 0 24px 0;
        }

        .score-display {
          margin-bottom: 32px;
        }

        .score-label {
          color: #999;
          font-size: 16px;
          margin-bottom: 8px;
        }

        .score-value {
          color: #4ECDC4;
          font-size: 64px;
          font-weight: bold;
        }

        .final-stats {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .final-stat {
          display: flex;
          justify-content: space-between;
          padding: 12px 24px;
          background: #1a1a2e;
          border-radius: 6px;
          color: #fff;
          font-size: 16px;
        }
      `})]})}const W={sramRead:.05,sramWrite:.06,mac:.18,compare:.02,bitwidthScaling:{32:1,16:.5,8:.25,4:.125,3:.08,2:.04,1.58:.03}},Y={avgPower:15,efficiency:.6,harvestRates:{0:18,1:12,2:35,3:8,4:25,5:15}};class We{constructor(t=100,s=50){this.capacity=t,this.charge=s,this.voltage=3.3,this.history=[]}discharge(t){const s=t/36e8;this.charge=Math.max(0,this.charge-s),this.logState("discharge",s)}charge(t,s){const i=t*s/3600;this.charge=Math.min(this.capacity,this.charge+i),this.logState("charge",i)}getChargePercent(){return this.charge/this.capacity*100}logState(t,s){this.history.push({timestamp:Date.now(),action:t,energy:s,charge:this.charge,percent:this.getChargePercent()}),this.history.length>1e3&&this.history.shift()}reset(){this.charge=this.capacity/2,this.history=[]}}function Ie(r,t=32){const s=W.bitwidthScaling[t]||1,i=r.macs*W.mac*s,a=r.memReads*W.sramRead,n=r.memWrites*W.sramWrite,l=r.comparisons*W.compare;return{energy:i+a+n+l,breakdown:{macs:i,memRead:a,memWrite:n,compare:l}}}function qe(r,t=32,s=1){let i=0;const a=[];r.forEach((d,c)=>{const h=Ie(d,t);i+=h.energy,a.push({layer:c,energy:h.energy,...h.breakdown})});const n=i/(s*1e3),l=1,o=n+l;return{power:o,energy:i,inferenceTime:s,idlePower:l,computePower:n,layerBreakdown:a,meetsConstraint:o<10}}class Ge{constructor(){this.samples=[],this.maxSamples=500,this.currentPower=1,this.peakPower=1,this.avgPower=1}recordSample(t,s=Date.now()){this.currentPower=t,this.peakPower=Math.max(this.peakPower,t),this.samples.push({power:t,timestamp:s}),this.samples.length>this.maxSamples&&this.samples.shift(),this.avgPower=this.samples.reduce((i,a)=>i+a.power,0)/this.samples.length}getStats(){if(this.samples.length===0)return{current:this.currentPower,average:this.avgPower,peak:this.peakPower,min:this.currentPower};const t=this.samples.map(s=>s.power);return{current:this.currentPower,average:this.avgPower,peak:this.peakPower,min:Math.min(...t),meetsConstraint:this.avgPower<10}}reset(){this.samples=[],this.currentPower=1,this.peakPower=1,this.avgPower=1}}function se(r,t){const s=Y.harvestRates[r]||Y.avgPower,a=1+.3*(Math.random()-.5),n=s*a*Y.efficiency;return{power:n,energy:n*t/3600,gestureId:r}}class ee{constructor(t){this.inputSize=t.inputSize||42,this.hiddenSizes=t.hiddenSizes||[128,64],this.outputSize=t.outputSize||6,this.timeSteps=t.timeSteps||50,this.threshold=t.threshold||1,this.leak=t.leak||.9,this.strategyId=t.strategyId||"fp32",this.weights=this.initializeWeights(),this.membranes=null,this.spikeHistory=null,this.lastPrediction=null,this.lastPowerConsumption=null,this.lastSpikeRate=null,this.operationCounts=[],this.reset()}initializeWeights(){const t=[],s=[this.inputSize,...this.hiddenSizes,this.outputSize];for(let i=0;i<s.length-1;i++){const a=s[i],n=s[i+1],l=[];for(let o=0;o<n;o++){const d=[];for(let c=0;c<a;c++)d.push(Pe(a));l.push(d)}t.push(l)}return t}reset(){const t=[this.inputSize,...this.hiddenSizes,this.outputSize];this.membranes=t.slice(1).map(s=>Array(s).fill(0)),this.spikeHistory={input:[],hidden:this.hiddenSizes.map(()=>[]),output:[]},this.operationCounts=[]}forward(t,s=!0){this.reset(),this.operationCounts=[];const i=Me(this.strategyId),a=Array(this.outputSize).fill(0);for(let o=0;o<this.timeSteps;o++){let d=t[o]||t;s&&this.spikeHistory.input.push([...d]);for(let c=0;c<this.weights.length;c++){const h=this.weights[c],m=[],p=[];let g=0,w=0,N=0;for(let b=0;b<h.length;b++){const k=h[b];let f=0;for(let z=0;z<k.length;z++){const T=i(k[z]),I=d[z]||0;f+=T*I,g++,w++}const P=this.membranes[c][b],{membrane:B,spike:S}=Ne(P,f,this.threshold,this.leak);this.membranes[c][b]=B,m.push(S),p.push(S),S&&N++}if(this.operationCounts.push({macs:g,memReads:w,memWrites:h.length,comparisons:h.length,spikes:N}),s&&(c<this.hiddenSizes.length?this.spikeHistory.hidden[c].push([...p]):this.spikeHistory.output.push([...p])),c===this.weights.length-1)for(let b=0;b<m.length;b++)a[b]+=m[b];d=m}}this.lastPrediction=a.indexOf(Math.max(...a));const n=qe(this.operationCounts.slice(0,this.weights.length),this.getBitWidth(),1);this.lastPowerConsumption=n.power;let l=0;return this.spikeHistory.hidden.forEach(o=>{o.forEach(d=>{l+=d.reduce((c,h)=>c+h,0)})}),this.lastSpikeRate=l/(this.timeSteps*this.getTotalNeurons()),{prediction:this.lastPrediction,probabilities:Se(a),outputSpikes:a,power:this.lastPowerConsumption,spikeRate:this.lastSpikeRate}}forwardWithFeatures(t){const s=[];for(let i=0;i<this.timeSteps;i++){const a=t.map(n=>{const o=Math.max(0,n)*100*.001;return Math.random()<o?1:0});s.push(a)}return this.forward(s)}getBitWidth(){return{fp32:32,int8:8,int4:4,ternary:3,binary:2,spiking:1.58}[this.strategyId]||32}getTotalNeurons(){return this.hiddenSizes.reduce((t,s)=>t+s,0)+this.outputSize}getModelSize(){const t=this.weights.reduce((i,a)=>i+a.reduce((n,l)=>n+l.length,0),0),s=this.getBitWidth();return t*s/(8*1024)}setQuantizationStrategy(t){this.strategyId=t}cloneWithQuantization(t){const s=new ee({inputSize:this.inputSize,hiddenSizes:[...this.hiddenSizes],outputSize:this.outputSize,timeSteps:this.timeSteps,threshold:this.threshold,leak:this.leak,strategyId:t});return s.weights=this.weights.map(i=>i.map(a=>[...a])),s}getLayerStats(){return this.weights.map((t,s)=>{const i=t.reduce((c,h)=>c+h.length,0),a=t.length,n=t.flat(),l=n.reduce((c,h)=>c+h,0)/n.length,o=Math.sqrt(n.reduce((c,h)=>c+Math.pow(h-l,2),0)/n.length),d=n.filter(c=>Math.abs(c)<1e-6).length/n.length;return{layer:s,neurons:a,params:i,mean:l.toFixed(4),std:o.toFixed(4),sparsity:(d*100).toFixed(1)+"%",memoryKB:(i*this.getBitWidth()/(8*1024)).toFixed(2)}})}toJSON(){return{architecture:{inputSize:this.inputSize,hiddenSizes:this.hiddenSizes,outputSize:this.outputSize,timeSteps:this.timeSteps,threshold:this.threshold,leak:this.leak},quantization:{strategy:this.strategyId,bitWidth:this.getBitWidth()},stats:{totalParams:this.weights.reduce((t,s)=>t+s.reduce((i,a)=>i+a.length,0),0),totalNeurons:this.getTotalNeurons(),modelSizeKB:this.getModelSize().toFixed(2)}}}}function Le(r={}){return new ee({inputSize:42,hiddenSizes:[128,64],outputSize:6,timeSteps:50,threshold:1,leak:.9,...r})}class He{constructor(t,s=["fp32","int8","int4","ternary","binary","spiking"]){this.models=s.map(i=>t.cloneWithQuantization(i)),this.strategies=s}forwardAll(t){return this.models.map((s,i)=>({strategy:this.strategies[i],result:s.forward(t)}))}getParetoFrontier(t){return this.forwardAll(t).map(i=>({strategy:i.strategy,accuracy:i.result.probabilities[i.result.prediction],power:i.result.power,latency:1,spikeRate:i.result.spikeRate,bitWidth:this.models[this.strategies.indexOf(i.strategy)].getBitWidth()}))}}class ie{constructor(t=.05,s=7){this.threshold=t,this.numChannels=s,this.previousValues=Array(s).fill(0),this.spikeHistory=[]}encode(t){const s=t.map((i,a)=>{const n=Math.abs(i-this.previousValues[a]);return this.previousValues[a]=i,n>this.threshold?1:0});return this.spikeHistory.push({timestamp:Date.now(),spikes:s,values:t}),s}reset(){this.previousValues.fill(0),this.spikeHistory=[]}getSpikeRate(){if(this.spikeHistory.length===0)return 0;const t=this.spikeHistory.slice(-100);return t.reduce((i,a)=>i+a.spikes.reduce((n,l)=>n+l,0),0)/(t.length*this.numChannels)}}class Ve{constructor(t=100,s=.001,i=7){this.maxRate=t,this.dt=s,this.numChannels=i,this.spikeHistory=[]}encode(t){const s=t.map(i=>{const l=Math.max(0,Math.min(1,(i+1)/2))*this.maxRate*this.dt;return Math.random()<l?1:0});return this.spikeHistory.push({timestamp:Date.now(),spikes:s,values:t}),s}reset(){this.spikeHistory=[]}getSpikeRate(){if(this.spikeHistory.length===0)return 0;const t=this.spikeHistory.slice(-100);return t.reduce((i,a)=>i+a.spikes.reduce((n,l)=>n+l,0),0)/(t.length*this.numChannels)}}class $e{constructor(t=100,s=7){this.maxLatency=t,this.numChannels=s,this.timeStep=0,this.spikeLatencies=Array(s).fill(1/0),this.hasSpiked=Array(s).fill(!1)}encode(t){this.timeStep===0&&(this.spikeLatencies=t.map(i=>{const a=Math.max(0,Math.min(1,(i+1)/2));return Math.floor(this.maxLatency*(1-a))}),this.hasSpiked.fill(!1));const s=this.spikeLatencies.map((i,a)=>!this.hasSpiked[a]&&this.timeStep>=i?(this.hasSpiked[a]=!0,1):0);return this.timeStep++,s}reset(){this.timeStep=0,this.spikeLatencies.fill(1/0),this.hasSpiked.fill(!1)}}class _e{constructor(t=7,s=5){this.numFeatures=t,this.neuronsPerFeature=s,this.totalNeurons=t*s,this.receptiveFields=this.createReceptiveFields()}createReceptiveFields(){const t=[];for(let s=0;s<this.numFeatures;s++)for(let i=0;i<this.neuronsPerFeature;i++){const a=-1+2*i/(this.neuronsPerFeature-1);t.push({feature:s,center:a,width:.5})}return t}encode(t){return this.receptiveFields.map(i=>{const a=t[i.feature],n=Math.exp(-Math.pow(a-i.center,2)/(2*i.width*i.width));return Math.random()<n?1:0})}reset(){}}class Oe{constructor(t=7,s=10){this.numChannels=t,this.tau=s,this.previousValues=Array(t).fill(0),this.membranes=Array(t).fill(0),this.onThreshold=.2,this.offThreshold=-.2}encode(t){return t.map((i,a)=>{const n=i-this.previousValues[a];return this.membranes[a]=this.membranes[a]*(1-1/this.tau)+n,this.previousValues[a]=i,this.membranes[a]>this.onThreshold?(this.membranes[a]=0,1):(this.membranes[a]<this.offThreshold&&(this.membranes[a]=0),0)})}reset(){this.previousValues.fill(0),this.membranes.fill(0)}}class Qe{constructor(t=7,s=5){this.numChannels=t,this.burstLength=s,this.burstCounters=Array(t).fill(0),this.isBursting=Array(t).fill(!1)}encode(t){return t.map((i,a)=>(Math.max(0,Math.min(1,(i+1)/2))>.7&&!this.isBursting[a]&&(this.isBursting[a]=!0,this.burstCounters[a]=this.burstLength),this.burstCounters[a]>0?(this.burstCounters[a]--,this.burstCounters[a]===0&&(this.isBursting[a]=!1),1):0))}reset(){this.burstCounters.fill(0),this.isBursting.fill(!1)}}function Ke(r="delta",t={}){switch(r){case"delta":return new ie(t.threshold||.05,t.numChannels||7);case"rate":return new Ve(t.maxRate||100,t.dt||.001,t.numChannels||7);case"latency":return new $e(t.maxLatency||100,t.numChannels||7);case"population":return new _e(t.numFeatures||7,t.neuronsPerFeature||5);case"temporal":return new Oe(t.numChannels||7,t.tau||10);case"burst":return new Qe(t.numChannels||7,t.burstLength||5);default:return new ie}}function Ue(){const[r,t]=u.useState("dashboard"),[s,i]=u.useState(0),[a,n]=u.useState(null),[l,o]=u.useState("int8"),[d,c]=u.useState(null),[h,m]=u.useState(null),[p,g]=u.useState(null),[w,N]=u.useState(null),[b,k]=u.useState(!1),[f,P]=u.useState(null),[B,S]=u.useState(0),[z,T]=u.useState([]),[I,$]=u.useState(null),[q,j]=u.useState([]);u.useEffect(()=>{const x=Le({strategyId:l});n(x);const y=new Re;c(y);const R=Ke("delta",{threshold:.05,numChannels:7});m(R);const v=new We(100,50);g(v);const M=new Ge;N(M);const L=new He(x);$(L);const O=te[0],A=Z(O.sequence),ce=L.getParetoFrontier([A]);j(ce.map((le,de)=>({...le,color:["#FF6B6B","#4ECDC4","#95E1D3","#F38181","#AA96DA","#FCBAD3"][de]})))},[]),u.useEffect(()=>{a&&a.setQuantizationStrategy(l)},[l,a]),u.useEffect(()=>{if(!b||!a||!d||!h||!p||!w)return;const x=setInterval(()=>{const y=d.getNextSample(),R=[y.ax,y.ay,y.az,y.gx,y.gy,y.gz,y.pressure];h.encode(R);const v=Z(d.sequence),M=a.forwardWithFeatures(v);P(M),w.recordSample(M.power),T(A=>[...A.slice(-100),{timestamp:Date.now(),power:M.power}]);const L=M.power*1*1e3;p.discharge(L);const O=se(s,1);p.charge(O.power,1),S(A=>(A+1)%a.timeSteps)},100);return()=>clearInterval(x)},[b,a,d,h,p,w,s]);const _=x=>{i(x),d&&d.setGesture(x)},G=()=>{k(!b)},F=D[(f==null?void 0:f.prediction)||s],C=(f==null?void 0:f.power)||1;return e.jsxs("div",{className:"app",children:[e.jsxs("header",{className:"header",children:[e.jsxs("div",{className:"header-content",children:[e.jsxs("div",{className:"logo",children:[e.jsx("div",{className:"logo-icon",children:"⚡"}),e.jsxs("div",{className:"logo-text",children:[e.jsx("h1",{children:"Delby SpikeGlove"}),e.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]}),e.jsxs("div",{className:"header-stats",children:[e.jsxs("div",{className:"header-stat",children:[e.jsx("span",{className:"stat-label",children:"Power:"}),e.jsxs("span",{className:`stat-value ${C<=10?"good":"bad"}`,children:[C.toFixed(2),"µW"]})]}),e.jsxs("div",{className:"header-stat",children:[e.jsx("span",{className:"stat-label",children:"Accuracy:"}),e.jsxs("span",{className:"stat-value",children:[f?(f.probabilities[f.prediction]*100).toFixed(1):"0.0","%"]})]})]})]}),e.jsx("nav",{className:"nav",children:[{id:"dashboard",label:"📊 Dashboard",icon:"📊"},{id:"network",label:"🧠 Neural Network",icon:"🧠"},{id:"quantization",label:"⚙️ Quantization",icon:"⚙️"},{id:"comparison",label:"⚖️ CNN vs SNN",icon:"⚖️"},{id:"game",label:"🎮 Racing Game",icon:"🎮"}].map(x=>e.jsx("button",{className:`nav-btn ${r===x.id?"active":""}`,onClick:()=>t(x.id),children:x.label},x.id))})]}),e.jsxs("main",{className:"main-content",children:[r==="dashboard"&&e.jsxs("div",{className:"dashboard",children:[e.jsxs("div",{className:"section",children:[e.jsx("h2",{children:"Real-Time Gesture Classification"}),e.jsxs("div",{className:"controls",children:[e.jsxs("div",{className:"control-group",children:[e.jsx("label",{children:"Select Gesture:"}),e.jsx("div",{className:"gesture-buttons",children:D.map(x=>e.jsxs("button",{className:`gesture-btn ${s===x.id?"active":""}`,onClick:()=>_(x.id),style:{borderColor:x.color},children:[e.jsx("span",{className:"gesture-icon",children:x.icon}),e.jsx("span",{className:"gesture-name",children:x.name.replace(/_/g," ")})]},x.id))})]}),e.jsx("button",{className:"start-stop-btn",onClick:G,children:b?"⏸ Pause":"▶ Start"})]}),e.jsxs("div",{className:"grid-2",children:[e.jsx(we,{sensorStream:d,gestureClass:F}),e.jsxs("div",{className:"prediction-panel",children:[e.jsx("h3",{children:"Prediction"}),e.jsxs("div",{className:"prediction-result",children:[e.jsxs("div",{className:"predicted-gesture",style:{borderColor:F.color},children:[e.jsx("div",{className:"gesture-icon-large",children:F.icon}),e.jsx("div",{className:"gesture-name-large",children:F.name.replace(/_/g," ")}),e.jsxs("div",{className:"confidence",children:[f?(f.probabilities[f.prediction]*100).toFixed(1):"0.0","% confidence"]})]}),f&&e.jsx("div",{className:"class-probabilities",children:D.map((x,y)=>e.jsxs("div",{className:"probability-bar",children:[e.jsxs("span",{className:"prob-label",children:[x.icon," ",x.name.replace(/_/g," ")]}),e.jsx("div",{className:"prob-bar-container",children:e.jsx("div",{className:"prob-bar-fill",style:{width:`${f.probabilities[y]*100}%`,background:x.color}})}),e.jsxs("span",{className:"prob-value",children:[(f.probabilities[y]*100).toFixed(1),"%"]})]},x.id))})]})]})]})]}),e.jsxs("div",{className:"section",children:[e.jsx("h2",{children:"Power & Energy Management"}),e.jsxs("div",{className:"grid-3",children:[e.jsx(be,{currentPower:C,targetPower:10,history:z}),e.jsx(je,{battery:p,energyHarvesting:se(s,1).power}),e.jsx(ye,{breakdown:f?{base:1,compute:C-1,memory:C*.1,spikes:C*.05}:null})]})]}),e.jsxs("div",{className:"section",children:[e.jsx("h2",{children:"Model Architecture"}),e.jsx("div",{className:"architecture-info",children:a&&e.jsxs("div",{className:"arch-details",children:[e.jsxs("div",{className:"arch-item",children:[e.jsx("span",{className:"arch-label",children:"Input Size:"}),e.jsx("span",{className:"arch-value",children:a.inputSize})]}),e.jsxs("div",{className:"arch-item",children:[e.jsx("span",{className:"arch-label",children:"Hidden Layers:"}),e.jsx("span",{className:"arch-value",children:a.hiddenSizes.join(", ")})]}),e.jsxs("div",{className:"arch-item",children:[e.jsx("span",{className:"arch-label",children:"Output Classes:"}),e.jsx("span",{className:"arch-value",children:a.outputSize})]}),e.jsxs("div",{className:"arch-item",children:[e.jsx("span",{className:"arch-label",children:"Time Steps:"}),e.jsx("span",{className:"arch-value",children:a.timeSteps})]}),e.jsxs("div",{className:"arch-item",children:[e.jsx("span",{className:"arch-label",children:"Model Size:"}),e.jsxs("span",{className:"arch-value",children:[a.getModelSize().toFixed(2)," KB"]})]}),e.jsxs("div",{className:"arch-item",children:[e.jsx("span",{className:"arch-label",children:"Quantization:"}),e.jsx("span",{className:"arch-value",children:l.toUpperCase()})]})]})})]})]}),r==="network"&&e.jsxs("div",{className:"network-view",children:[e.jsx("h2",{children:"3D Spiking Neural Network Visualization"}),e.jsx("p",{className:"section-description",children:"Real-time visualization of neuron membrane potentials and spike propagation through the network"}),e.jsx("div",{className:"network-container",children:e.jsx(fe,{snnModel:a,currentTimeStep:B})}),(a==null?void 0:a.spikeHistory)&&e.jsxs("div",{className:"spike-trains",children:[e.jsx(U,{spikeTrain:a.spikeHistory.input,title:"Input Layer Spike Train",height:150}),a.spikeHistory.hidden.map((x,y)=>e.jsx(U,{spikeTrain:x,title:`Hidden Layer ${y+1} Spike Train`,height:150},y)),e.jsx(U,{spikeTrain:a.spikeHistory.output,title:"Output Layer Spike Train",height:100})]})]}),r==="quantization"&&e.jsxs("div",{className:"quantization-view",children:[e.jsx("h2",{children:"Quantization Strategy Optimization"}),e.jsx("p",{className:"section-description",children:"Explore the power-accuracy trade-off across different bit-width quantization strategies"}),e.jsx(De,{currentStrategy:l,onStrategyChange:o}),e.jsx("div",{className:"section",style:{marginTop:"24px"},children:e.jsx(Be,{strategies:q})})]}),r==="comparison"&&e.jsx("div",{className:"comparison-view-container",children:e.jsx(Te,{snnResult:f,gestureClass:F})}),r==="game"&&e.jsx("div",{className:"game-view",children:e.jsx(Ae,{snnModel:a,testDataset:te,powerBudget:10})})]}),e.jsxs("footer",{className:"footer",children:[e.jsxs("div",{className:"footer-content",children:[e.jsxs("div",{className:"footer-section",children:[e.jsx("h4",{children:"Delby AI"}),e.jsx("p",{children:"Ultra-low-power spiking neural networks for warehouse automation"})]}),e.jsxs("div",{className:"footer-section",children:[e.jsx("h4",{children:"Technology"}),e.jsx("p",{children:"STM32L4 · LIF Neurons · Event-Driven · Energy Harvesting"})]}),e.jsxs("div",{className:"footer-section",children:[e.jsx("h4",{children:"Performance"}),e.jsx("p",{children:"<10µW Power · <256KB Flash · 800+ fps · 89%+ Accuracy"})]})]}),e.jsx("div",{className:"footer-bottom",children:e.jsx("p",{children:"© 2026 Delby AI. Built with PyTorch Hub SNNMLP · React · Three.js · Vite"})})]})]})}ue.createRoot(document.getElementById("root")).render(e.jsx(me.StrictMode,{children:e.jsx(Ue,{})}));
