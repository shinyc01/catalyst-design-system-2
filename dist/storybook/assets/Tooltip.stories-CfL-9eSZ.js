import{I as s}from"./surfaces-Ce_4kacs.js";import{I as r}from"./theme-light-DmGSR9yW.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-x-G-dxfr.js";import"./index-CwPCC0ZT.js";const i=s.find(a=>a.name==="Tooltip"),u={title:"Surfaces & Feedback/Tooltip",component:r.Tooltip,tags:["autodocs"],parameters:{docs:{description:{component:`**Figma:** tooltip-organism (67:6151)


Use: A short non-interactive label on hover and focus (text, status, date, avatar, metadata), 4 from its trigger, \`--z-index-tooltip\` above toasts. Rules 14.11, 9.2.

Motion: fades in over 100 after the 300 pointer wait; at once on keyboard focus; closes at once (rule 5.1) after a 100 grace once the pointer has left the trigger and the bubble.

Behaviour (2.0.7, WCAG 1.4.13): hoverable (the pointer can rest on the bubble), Esc closes it from anywhere while shown (rule 14.11, UI version).

Text (rule 8.48): 1–2 short sentences, about 150 characters at most; it wraps inside the 20rem bubble (2.0.7, was one line); a disabled reason says why and what unlocks it ("Only portfolio owners can publish").

Don't: Essential content, headings, links, buttons or forms (→ popover).

Anchored mode (2.0.11): \`anchor\` (an element, ref or function) shows the bubble for that element without wrapping it, in a portal that flips above when there is no room; \`when(el)\` (e.g. \`IFS.isTruncated\`) and \`active\` (keyboard focus) decide when. Used for cut-off values, "+N" tags and icon-only segments.`}},design:{type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=67-6151"}}},e={name:"All variants & states",render:()=>i.render()};var t,o,n;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'All variants & states',
  render: () => section.render()
}`,...(n=(o=e.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};const f=["AllVariants"];export{e as AllVariants,f as __namedExportsOrder,u as default};
