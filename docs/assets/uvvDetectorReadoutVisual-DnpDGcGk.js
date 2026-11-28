import{r as g,j as e}from"./index-BWPVV9K5.js";const D={width:720,height:530},_={wavy:{path:`
            M0.481567 82.9444
            C0.481567 82.9444 23.0623 1.40592 54.6752 1.40592
            C86.2881 1.40592 89.9465 42.2794 106.611 82.9444
            C122.409 121.497 130.095 159.5 157.643 159.5
            C185.191 159.5 192.787 121.881 207.772 82.9444
            C223.454 42.1961 228.094 1.40592 263.772 1.40592
            C299.45 1.40592 299.582 42.2376 314.353 82.9444
            C328.411 121.689 342.041 159.5 365.385 159.5
            C389.002 159.5 404.474 120.8 419.127 81.5855
            C434.174 41.3141 448.392 0.500002 472.417 0.500002
            C519.836 0.500002 532.482 81.5855 532.482 81.5855
        `,start:{x:.481567,y:82.9444},end:{x:532.482,y:81.5855},width:532.482-.481567,height:159.5-.5},straight:{path:"M 0 0 H 100",start:{x:0,y:0},end:{x:100,y:0}}},x={path:"M 0 0 L 16 8 L 0 16 Z",width:16,anchors:{tip:{x:16,y:16},center:{x:8,y:8},topBack:{x:0,y:0},bottomBack:{x:0,y:16}}};function m(t,r){return`${t}-${r}`}function A({bgGradId:t}){return e.jsxs("g",{className:"UVVDetReadVisual_ChamberFrame",children:[e.jsx("rect",{x:"-17",y:"-12",width:"756",height:"500",rx:"28",fill:`url(#${t})`,className:"UVVDetReadVisual_Backplate"}),e.jsx("path",{d:`M 60 124
                    V 40
                    H 650
                    V 288
                    H 60
                    V 203`,className:"UVVDetReadVisual_ChamberLine"}),e.jsx("path",{d:`M 182.9 100 H 330.4 
                    M 379.6 100 H 527
                    M 281.2 237 H 428.75`,className:"UVVDetReadVisual_Dynodes"}),e.jsx("path",{d:"M 84.6 237 H 231.2",className:"UVVDetReadVisual_Cathode"}),e.jsx("path",{d:"M 477.9, 237 H 625.4",className:"UVVDetReadVisual_Anode"}),e.jsx("path",{d:`
                    M 256.65 100 V 200 
                    M 453.6 100 V 200

                    M 157.9 237 V 160

                    M 584.44 237 V 400
                    M 354.98 237 V 350 
                    M 141.25 237 V 380

                `,className:"UVVDetReadVisual_Guide"})]})}function L(t){return Math.hypot(t.end.x-t.start.x,t.end.y-t.start.y)}function j({x:t,y:r,angle:i,size:a=16,anchor:s="center",angleOffset:n=0,fill:d="var(--c-glow-4)",className:l="UVVDetReadVisual_ArrowHead"}){const o=x.anchors[s]??x.anchors.center,c=a/x.width;return e.jsx("g",{transform:`
                translate(${t} ${r})
                rotate(${i+n})
                scale(${c})
                translate(${-o.x} ${-o.y})
            `,children:e.jsx("path",{d:x.path,className:l,fill:d})})}function f({arrows:t,traceGradId:r}){return e.jsx("g",{className:"UVVDetReadVisual_Arrows",children:t.map(i=>{const{id:a,startX:s,startY:n,endX:d,endY:l,shape:o="straight",stroke:c=`url(#${r})`,className:u="UVVDetReadVisual_Arrow",head:V={}}=i,h=_[o];if(!h)return null;const w=d-s,y=l-n,R=Math.hypot(w,y),p=Math.atan2(y,w)*180/Math.PI,U=R/L(h);return e.jsxs("g",{className:"UVVDetReadVisual_ArrowGroup",children:[e.jsx("g",{transform:`
                                translate(${s} ${n})
                                rotate(${p})
                                scale(${U})
                                translate(${-h.start.x} ${-h.start.y})
                            `,children:e.jsx("path",{d:h.path,className:u,stroke:c,fill:"none",vectorEffect:"non-scaling-stroke"})}),e.jsx(j,{x:d,y:l,angle:p,size:V.size??16,anchor:V.anchor??"center",angleOffset:V.angleOffset??0,fill:V.fill??"var(--c-glow-4)",className:V.className??"UVVDetReadVisual_ArrowHead"})]},a)})})}function M({labels:t}){return e.jsx("g",{className:"UVVDetReadVisual_ArrowLabels",children:t.map(r=>{const{id:i,x:a,y:s,lines:n,textAnchor:d="middle",className:l="UVVDetReadVisual_ArrowLabel",rotate:o=0,lineHeight:c=18}=r;return e.jsx("text",{x:a,y:s,textAnchor:d,className:l,transform:o?`rotate(${o} ${a} ${s})`:void 0,children:n.map((u,V)=>e.jsx("tspan",{x:a,dy:V===0?0:c,children:u},`${i}-${u}`))},i)})})}function N({dashes:t}){const r=Array.from(new Map(t.map(({x1:a,y1:s})=>[`${a}-${s}`,{x:a,y:s}])).values()),i=Array.from(new Map(t.filter(({endPulse:a})=>a).map(({x2:a,y2:s})=>[`${a}-${s}`,{x:a,y:s}])).values());return e.jsxs("g",{className:"UVVDetReadVisual_Cascade",children:[t.map(({id:a,x1:s,y1:n,x2:d,y2:l,delay:o=0})=>e.jsxs("g",{className:"UVVDetReadVisual_CascadeSegment",style:{"--static-delay":`${o}s`,"--reveal-delay":`${o+.5}s`},children:[e.jsx("path",{d:`M ${s} ${n} L ${d} ${l}`,className:"UVVDetReadVisual_CascadeDashStatic",pathLength:"100"}),e.jsx("path",{d:`M ${s} ${n} L ${d} ${l}`,className:"UVVDetReadVisual_CascadeDashReveal",pathLength:"100"})]},a)),r.map(({x:a,y:s})=>e.jsx("circle",{cx:a,cy:s,r:"3",className:"UVVDetReadVisual_CascadePulse UVVDetReadVisual_CascadePulse--start"},`start-${a}-${s}`)),i.map(({x:a,y:s})=>e.jsx("circle",{cx:a,cy:s,r:"3",className:"UVVDetReadVisual_CascadePulse UVVDetReadVisual_CascadePulse--end"},`end-${a}-${s}`))]})}function C(){return e.jsxs("g",{className:"UVVDetReadVisual_CircuitSystem","aria-hidden":"true",children:[e.jsxs("g",{className:"UVVDetReadVisual_CircuitTraces",children:[e.jsx("path",{d:`
                        M 141.25 237 V 380 
                        M 256.65 100 V 350
                        M 453.6 101 V 420
                        M 354.98 237 V 400 H 395
                        M 395 380 V 420
                        M 415 380 V 420
                        M 415 400 H 510
                        M 530 400 H 630
                        M 510 380 V 420
                        M 530 380 V 420
                        M 584.44 237 V 425
                        M 560 425 H 615
                        M 570 435 H 605
                        M 580 445 H 595
                        M 700 400 H 740
                    `,className:"UVVDetReadVisual_CircuitComponent"}),e.jsx("path",{d:`
                        M 141.25 350 H 170 
                        M 240 350 H 280
                        M 340 350 H 370
                        M 440 350 H 470
                        M 560 350 H 584.44
                    `,className:"UVVDetReadVisual_CircuitComponent"}),e.jsx("path",{d:`
                        M 170 350
                        L 176 350
                        L 182 340
                        L 188 360
                        L 194 340
                        L 200 360
                        L 206 340
                        L 212 360
                        L 218 340
                        L 224 360
                        L 230 340
                        L 236 350
                        L 240 350

                        M 280 350
                        L 284 350
                        L 289 340
                        L 294 360
                        L 299 340
                        L 304 360
                        L 309 340
                        L 314 360
                        L 319 340
                        L 324 360
                        L 329 340
                        L 334 350
                        L 340 350

                        M 370 350
                        L 376 350
                        L 382 340
                        L 388 360
                        L 394 340
                        L 400 360
                        L 406 340
                        L 412 360
                        L 418 340
                        L 424 360
                        L 430 340
                        L 436 350
                        L 440 350

                        M 470 350
                        L 476 350
                        L 483 340
                        L 490 360
                        L 497 340
                        L 504 360
                        L 511 340
                        L 518 360
                        L 525 340
                        L 532 360
                        L 539 340
                        L 546 360
                        L 553 350
                        L 560 350
                    `,className:"UVVDetReadVisual_CircuitComponent"}),e.jsx("circle",{cx:"141.25",cy:"390",r:"10"}),e.jsx("path",{d:"M 630 350 V 450 L 700 400 Z",className:"UVVDetReadVisual_CircuitComponent_Amp"})]}),e.jsxs("g",{className:"UVVDetReadVisual_CircuitLabels",children:[e.jsx("text",{x:"660",y:"405",textAnchor:"middle",className:"UVVDetReadVisual_CircuitLabel",children:"op-amp"}),e.jsx("text",{x:"150",y:"450",textAnchor:"middle",className:"UVVDecReadoutVisual_TitleText",children:"LIGHT BECOMES DATA!"})]})]})}function H(){const t=g.useId().replace(/:/g,""),r=m(t,"bgGrad"),i=m(t,"detectorGrad"),a=m(t,"traceGrad"),s=m(t,"softGlow"),n=[{id:"input-wavy-arrow",shape:"wavy",startX:20,startY:163.5,endX:150.9,endY:225,head:{size:16,anchor:"center",angleOffset:60,fill:"var(--c-glow-4)"}},{id:"arrow-2",shape:"straight",startX:335,startY:30,endX:260,endY:85,className:"UVVDetReadVisual_Arrow UVVDetReadVisual_Arrow--straight UVVDetReadVisual_ArrowDynodes",head:{className:"UVVDetReadVisual_ArrowHead UVVDetReadVisual_ArrowHead--straight UVVDetReadVisual_ArrowDynodes"}},{id:"arrow-3",shape:"straight",startX:355,startY:30,endX:440,endY:85,className:"UVVDetReadVisual_Arrow UVVDetReadVisual_Arrow--straight UVVDetReadVisual_ArrowDynodes",head:{className:"UVVDetReadVisual_ArrowHead UVVDetReadVisual_ArrowHead--straight UVVDetReadVisual_ArrowDynodes"}},{id:"arrow-4",shape:"straight",startX:145,startY:100,endX:195,endY:150,className:"UVVDetReadVisual_Arrow UVVDetReadVisual_Arrow--straight UVVDetReadVisual_ArrowPhoton",head:{className:"UVVDetReadVisual_ArrowHead UVVDetReadVisual_ArrowHead--straight UVVDetReadVisual_ArrowPhoton"}},{id:"arrow-5",shape:"straight",startX:60,startY:300,endX:100,endY:245,className:"UVVDetReadVisual_Arrow UVVDetReadVisual_Arrow--straight UVVDetReadVisual_ArrowCathode",head:{className:"UVVDetReadVisual_ArrowHead UVVDetReadVisual_ArrowHead--straight UVVDetReadVisual_ArrowCathode"}},{id:"arrow-6",shape:"straight",startX:640,startY:300,endX:600,endY:245,className:"UVVDetReadVisual_Arrow UVVDetReadVisual_Arrow--straight UVVDetReadVisual_ArrowAnode",head:{className:"UVVDetReadVisual_ArrowHead UVVDetReadVisual_ArrowHead--straight UVVDetReadVisual_ArrowAnode"}},{id:"arrow-7",shape:"straight",startX:600,startY:90,endX:550,endY:140,className:"UVVDetReadVisual_Arrow UVVDetReadVisual_Arrow--straight UVVDetReadVisual_ArrowPhoton",head:{className:"UVVDetReadVisual_ArrowHead UVVDetReadVisual_ArrowHead--straight UVVDetReadVisual_ArrowPhoton"}}],d=[{id:"input-arrow-label1",x:82,y:140,lines:["Radiation","hν"],textAnchor:"middle",className:"UVVDetReadVisual_ArrowLabel"},{id:"input-arrow-label2",x:122,y:75,lines:["photoelectron","cascade"],textAnchor:"middle",className:"UVVDetReadVisual_ArrowLabel"},{id:"input-arrow-label3",x:345,y:20,lines:["dynodes"],textAnchor:"middle",className:"UVVDetReadVisual_ArrowLabel"},{id:"input-arrow-label3",x:55,y:315,lines:["photoemissive","cathode"],textAnchor:"middle",className:"UVVDetReadVisual_ArrowLabel"},{id:"input-arrow-label4",x:670,y:315,lines:["anode"],textAnchor:"middle",className:"UVVDetReadVisual_ArrowLabel"},{id:"input-arrow-label5",x:650,y:64,lines:["secondary","electrons"],textAnchor:"middle",className:"UVVDetReadVisual_ArrowLabel"}],l=[{id:"dash-1",x1:157.9,y1:237,x2:256.65,y2:100,delay:0},{id:"dash-2",x1:256.65,y1:100,x2:330.4,y2:237,delay:1.6},{id:"dash-3",x1:256.65,y1:100,x2:379.56,y2:237,delay:1.6},{id:"dash-4",x1:330.4,y1:237,x2:409.1,y2:100,delay:3.2},{id:"dash-5",x1:330.4,y1:237,x2:468.04,y2:100,delay:3.2},{id:"dash-6",x1:379.56,y1:237,x2:438.6,y2:100,delay:3.2},{id:"dash-7",x1:379.56,y1:237,x2:497.5,y2:100,delay:3.2},{id:"dash-8",x1:409.1,y1:100,x2:494.3,y2:237,delay:4.8,endPulse:!0},{id:"dash-9",x1:409.1,y1:100,x2:592.6,y2:237,delay:4.8,endPulse:!0},{id:"dash-10",x1:468.04,y1:100,x2:527.1,y2:237,delay:4.8,endPulse:!0},{id:"dash-11",x1:468.04,y1:100,x2:559.8,y2:237,delay:4.8,endPulse:!0},{id:"dash-12",x1:438.6,y1:100,x2:543.5,y2:237,delay:4.8,endPulse:!0},{id:"dash-13",x1:438.6,y1:100,x2:576.2,y2:237,delay:4.8,endPulse:!0},{id:"dash-14",x1:497.5,y1:100,x2:510.7,y2:237,delay:4.8,endPulse:!0},{id:"dash-15",x1:497.5,y1:100,x2:609,y2:237,delay:4.8,endPulse:!0}];return e.jsxs("figure",{className:"UVVDetReadVisual_Shell",children:[e.jsxs("svg",{className:"UVVDetReadVisual_SVG",viewBox:`0 0 ${D.width} ${D.height}`,role:"img",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:r,x1:"32",y1:"42",x2:"688",y2:"262",gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{offset:"0%",stopColor:"color-mix(in oklab, var(--surface) 88%, var(--c-ink))"}),e.jsx("stop",{offset:"100%",stopColor:"color-mix(in oklab, var(--surface-2) 78%, var(--c-shadow))"})]}),e.jsxs("linearGradient",{id:i,x1:"312",y1:"106",x2:"364",y2:"182",gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{offset:"0%",stopColor:"var(--c-glow-1)"}),e.jsx("stop",{offset:"55%",stopColor:"var(--c-glow-2)"}),e.jsx("stop",{offset:"100%",stopColor:"var(--c-glow-3)"})]}),e.jsxs("linearGradient",{id:a,x1:"0%",y1:"0%",x2:"100%",y2:"0%",gradientUnits:"objectBoundingBox",children:[e.jsx("stop",{offset:"0%",stopColor:"var(--c-glow-1)"}),e.jsx("stop",{offset:"55%",stopColor:"var(--c-glow-3)"}),e.jsx("stop",{offset:"100%",stopColor:"var(--c-glow-4)"})]}),e.jsxs("filter",{id:s,x:"-40%",y:"-40%",width:"180%",height:"180%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),e.jsxs("g",{className:"UVVDetReadoutVisual_Stage",children:[e.jsxs("g",{filter:`url(#${s})`,children:[e.jsx(A,{bgGradId:r}),e.jsx(f,{arrows:n,traceGradId:a}),e.jsx(N,{dashes:l})]}),e.jsx(C,{}),e.jsx(M,{labels:d})]})]}),e.jsx("figcaption",{className:"UVVDetReadVisual_Caption",children:"Transmitted light reaches the photomultiplier tube, where weak optical signals are amplified through a photoelectron cascade and sent to the readout circuit. In the UV-Vis model, this is where sample/reference transmission becomes the digitized absorbance trace, A(λ)."})]})}export{H as default};
//# sourceMappingURL=uvvDetectorReadoutVisual-DnpDGcGk.js.map
