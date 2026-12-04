import{I as s}from"./surfaces-CsP78wLv.js";import{I as r}from"./patterns-trace-D4qxISx2.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-x-G-dxfr.js";import"./index-CwPCC0ZT.js";const i=s.find(o=>o.name==="Snackbar"),h={title:"Surfaces & Feedback/Snackbar",component:r.Snackbar,tags:["autodocs"],parameters:{docs:{description:{component:`**Figma:** snackbar-organism (3795:29459)


Use: Rule 14.12; show one with \`IFS.toast\`. Placement: the one top-end stack, rule 4.2 (one page margin in, below the header, 8 apart, newest on top).

Timing (rule 14.12, G5): with an action at least 10 s, then until the user's next command elsewhere (a click on a control, an edit, a navigation); without one 5 s by default (5–7 s); hover and focus hold it; Esc closes the newest one without moving focus (rule 9.6); one action snackbar at a time. A pattern that renders its own Snackbar uses \`IFS.useSnackbarTiming({ action, duration, onClose })\`. No live role of its own: \`IFS.toast\` announces it (rule 9.19).

Motion: slides in 16 from the end side over 100; closes with a fade and 16 back to the end side in 50 (rule 5.1).`}},design:{type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=3795-29459"}}},e={name:"All variants & states",render:()=>i.render()};var n,t,a;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'All variants & states',
  render: () => section.render()
}`,...(a=(t=e.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};const g=["AllVariants"];export{e as AllVariants,g as __namedExportsOrder,h as default};
