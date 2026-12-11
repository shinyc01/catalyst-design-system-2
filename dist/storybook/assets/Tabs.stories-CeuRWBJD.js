import{I as o}from"./navigation-jyh6grkt.js";import{I as i}from"./theme-light-B00toxW_.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-x-G-dxfr.js";import"./index-CwPCC0ZT.js";const r=o.find(s=>s.name==="Tabs"),h={title:"Navigation/Tabs",component:i.Tabs,tags:["autodocs"],parameters:{docs:{description:{component:`**Figma:** tab (1440:5039), tab-organism (3412:32038)


Use: One tab; use \`show-counter\` for table filter tabs. A tab with 0 items stays enabled and shows "0" (NV-U3, owner Dec 10; rule 14.6); Figma's disabled "0" tab is not used.


Use: Switching between peer views of one page; also the library table filter with counts (rule 14.6).

Overflow (4-B / 4-B2, owner Dec 9): tabs never scroll. The tabs that don't fit go into "More" on every device: it sits right after the last visible tab, looks like a tab ("More" + 16 chevron) and shows no count; it opens the kit \`Menu\` with each hidden tab and its count. The selected tab always stays in the row (picking a hidden one swaps it into the last visible place). \`moreLabel\` renames it.

Panels (NV-6, Dec 10): each tab has an id; put the content in \`TabPanel tabsId={Tabs id} value={tab value}\` (\`role="tabpanel"\`, named by its tab, a tab stop while it holds nothing focusable); a tab points to its panel (\`aria-controls\`) when the panel is on the page. Counters are read as part of the name, "Open, 12", in the row and in the More menu (NV-7).

Don't: Stage or section navigation, or step progress.`}},design:[{name:"tab",type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=1440-5039"},{name:"tab-organism",type:"figma",url:"https://www.figma.com/design/atgUmwcA1AE5sjFoWBT7ar/IFS-Design-System?node-id=3412-32038"}]}},e={name:"All variants & states",render:()=>r.render()};var t,a,n;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'All variants & states',
  render: () => section.render()
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};const g=["AllVariants"];export{e as AllVariants,g as __namedExportsOrder,h as default};
