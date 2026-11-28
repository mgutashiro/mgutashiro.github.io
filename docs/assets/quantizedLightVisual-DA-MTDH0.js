import{j as e}from"./index-BWPVV9K5.js";const x=74,u=290,o=(x+u)/2,i=350,r=670,d=(i+r)/2,t=r-i,m=i,c=[{id:0,y:350,label:"GS"},{id:1,y:221,label:"E1"},{id:2,y:116,label:"E2"}],h=c[0].y,l=c[1].y,s=l,a=20,$=`
    M ${i} ${s}
    C ${i+t*.08} ${s-a},
    ${i+t*.17} ${s-a},
    ${i+t*.25} ${s}
    C ${i+t*.33} ${s+a},
    ${i+t*.42} ${s+a},
    ${i+t*.5} ${s}
    C ${i+t*.58} ${s-a},
    ${i+t*.67} ${s-a},
    ${i+t*.75} ${s}
    C ${i+t*.83} ${s+a},
    ${i+t*.92} ${s+a},
    ${r} ${s}
`;function y(){return e.jsxs("div",{className:"qiVisual",children:[e.jsx("div",{className:"qiAnimationStage","aria-label":"Quantized interaction visual",children:e.jsxs("svg",{className:"qiSvg",viewBox:"0 0 720 380",role:"img","aria-labelledby":"qiTitle qiDesc",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:"qiSoftGlow",x:"-8%",y:"-8%",width:"116%",height:"116%",children:[e.jsx("feGaussianBlur",{stdDeviation:"1.2",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),e.jsx("clipPath",{id:"qiWaveClip",children:e.jsx("rect",{x:i,y:s-18,width:r-i,height:"36",rx:"8"})})]}),e.jsx("text",{x:"62",y:"48",className:"qiSideLabel",children:"molecular eigenstates"}),e.jsx("text",{x:d,y:"48",textAnchor:"middle",className:"qiSideLabel",children:"radiation field"}),c.map(n=>e.jsxs("g",{children:[e.jsx("line",{x1:x,y1:n.y,x2:u,y2:n.y,className:"qiLevel"}),e.jsx("text",{x:"40",y:n.y+5,className:"qiEnergyLabel",children:n.label})]},n.id)),e.jsx("circle",{cx:o,cy:h,r:"10",className:"qiElectron"}),e.jsxs("circle",{r:"6.5",className:"qiEmissionDot",children:[e.jsx("animate",{attributeName:"opacity",dur:"4.6s",repeatCount:"indefinite",values:"0;0;1;1;0;0",keyTimes:"0;0.30;0.3001;0.42;0.4201;1"}),e.jsx("animateMotion",{dur:"4.6s",repeatCount:"indefinite",calcMode:"linear",keyTimes:"0;0.30;0.3001;0.42;0.4201;1",keyPoints:"0;0;0;1;1;1",path:`M ${o} ${l} L ${m} ${l}`})]}),e.jsx("g",{clipPath:"url(#qiWaveClip)",children:e.jsxs("g",{opacity:"0",children:[e.jsx("animate",{attributeName:"opacity",dur:"4.6s",repeatCount:"indefinite",values:"0;0;1;1;0;0",keyTimes:"0;0.45;0.4501;0.62;0.82;1"}),e.jsx("animateTransform",{attributeName:"transform",type:"translate",dur:"4.6s",repeatCount:"indefinite",values:"0 0; 0 0; 0 0; 34 0; 48 0; 48 0",keyTimes:"0;0.45;0.4501;0.62;0.82;1"}),e.jsx("path",{d:$,className:"qiField",filter:"url(#qiSoftGlow)"})]})}),e.jsx("text",{x:d,y:"300",textAnchor:"middle",className:"qiFrequencyLabel",children:"ν tuned to resonance"})]})}),e.jsx("div",{className:"visualCaption",children:"The field promotes population from the ground state to an excited state. During relaxation, emitted radiation propagates outward across the field region."})]})}export{y as default};
//# sourceMappingURL=quantizedLightVisual-DA-MTDH0.js.map
