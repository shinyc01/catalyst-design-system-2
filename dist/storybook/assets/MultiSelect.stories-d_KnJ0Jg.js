import{I as i}from"./selection-U5_OWRln.js";import{I as a}from"./theme-light-BK0GXbfs.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-x-G-dxfr.js";import"./index-CwPCC0ZT.js";const r=i.find(o=>o.name==="MultiSelect"),u={title:"Selection/MultiSelect",component:a.MultiSelect,tags:["autodocs"],parameters:{docs:{description:{component:`**Figma:** multiple-select-organism (3273:33904) · multiple-select-atom (3200:7897) · multiple-select-list-atom (3273:32692)


Use: Choosing several options.

Notes: Editing happens in the popup (keyboard: rule 9.7). ✕ / Delete clears all, recoverable via an Undo toast. The tags stay inside the field; as many as fit (at most \`maxTags\`), then "+N" with the hidden names as its tooltip (3-F, Dec 8). The quiet variant shows "N selected".

Selected on top (2.0.11, SC-16, owner Dec 8): the list opens with the picks first under "Selected" with the count, then the rest; the order is a snapshot taken on open, so nothing moves while it is open, and it re-sorts on the next open.

2.0.11: "+N" and the quiet "N selected" show the hidden names in a Tooltip on hover and keyboard focus (SC-7, SC-8); the picked count is said once picking pauses (SC-10); clearing two or more values shows an Undo snackbar (SC-9); \`optionsLoading\` draws skeleton rows (SC-5).


Use: The closed multi-select field showing chips + "+N"; part of \`multiple-select-organism\`.


Use: One checkable option row in a multi-select popup.`}},design:[{name:"multiple-select-organism",type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=3273-33904"},{name:"multiple-select-atom",type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=3200-7897"},{name:"multiple-select-list-atom",type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=3273-32692"}]}},e={name:"All variants & states",render:()=>r.render()};var t,s,n;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'All variants & states',
  render: () => section.render()
}`,...(n=(s=e.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};const g=["AllVariants"];export{e as AllVariants,g as __namedExportsOrder,u as default};
