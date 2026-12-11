import{I as o}from"./canvas-D4R-5Wqo.js";import{I as r}from"./theme-light-CwU2Rd6-.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-x-G-dxfr.js";import"./index-CwPCC0ZT.js";const i=o.find(t=>t.name==="Canvas demo"),g={title:"Map & Canvas/Canvas demo",component:r["Canvas demo"],tags:["autodocs","needs-review"],parameters:{docs:{description:{component:`> ⚠️ **Needs review** — check these against Figma:
>
> - **Invented.** The mini-map is a stand-in. Figma describes a navigator but has no component for it.

**Figma:** canvas-background (1395:196712) + node-card + value-map-button + explore-map-button


Use: The infinite, pannable, zoomable ground plane for map-first and node-graph views (Value framework, Explore map).

\`baseMap\` dark | light | imagery (G3): what the map image is, so map glass picks black 40 (matches the theme) or black 85 (doesn't); an \`image\` with no \`baseMap\` is undeclared and takes the safe black 85 (rule 4.2).

\`summary\` (SF-6, Dec 10): a short text of what the canvas shows ("12 nodes in 3 columns, 2 with errors"), visually hidden and the canvas's description (WCAG 1.1.1).

Don't: Document-flow pages — those use the 12-column grid.`}},design:{type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=1395-196712"}}},e={name:"All variants & states",render:()=>i.render()};var a,n,s;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'All variants & states',
  render: () => section.render()
}`,...(s=(n=e.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};const u=["AllVariants"];export{e as AllVariants,u as __namedExportsOrder,g as default};
