import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { Button, IconButton } = IFS;
  const states = [undefined, 'hover', 'pressed', 'focus'];
  const Row = ({ label, children }) => <div className="g-row"><span className="g-label t-body-m-regular">{label}</span>{children}</div>;

  IFS_GALLERY.push({ name: 'Button', figma: 'button (65:3211)', render: () => <>
    {['primary', 'secondary', 'tertiary', 'ghost', 'cooper'].map(t => (
      <Row key={t} label={t}>
        {states.map(s => <Button key={s || 'default'} type={t} state={s} iconLeft="system-star-favourite" iconRight="system-heart">{s || 'Default'}</Button>)}
        <Button type={t} disabled iconLeft="system-star-favourite">Disabled</Button>
        <Button type={t} loading iconLeft="system-star-favourite">Loading</Button>
      </Row>
    ))}
    <Row label="sizes l / m / s">{['l', 'm', 's'].map(z => <Button key={z} type="primary" size={z} iconLeft="system-star-favourite" iconRight="system-heart">Label</Button>)}</Row>
    <Row label="loading l / m / s">{['l', 'm', 's'].map(z => <Button key={z} type="secondary" size={z} loading>Saving</Button>)}</Row>
    {/* Opens a menu (owner Dec 7): IFS.Menu marks its trigger aria-haspopup="menu" + aria-expanded; open = one step above hover, rest label; a caret turns up */}
    <Row label="opens a menu: rest / open">
      {['primary', 'secondary', 'tertiary', 'ghost'].map(t => <React.Fragment key={t}>
        <Button type={t} size="s" iconRight="arrow-caret-down-filled" aria-haspopup="menu" aria-expanded={false}>Create</Button>
        <Button type={t} size="s" iconRight="arrow-caret-down-filled" aria-haspopup="menu" aria-expanded state="pressed">Create</Button>
      </React.Fragment>)}
      <IFS.Menu label="Create" trigger={<Button type="secondary" size="s" iconRight="arrow-caret-down-filled">Create</Button>}
        items={[{ label: 'Investment' }, { label: 'Scenario' }, { label: 'Value framework' }]} />
    </Row>
    </> });

  // LinkButton (1-L1, owner Dec 7): a move to another page; the Button look on a real link, arrow-right at the end (external: chat-external-link + hidden text)
  IFS_GALLERY.push({ name: 'LinkButton', figma: 'button (65:3211) on a link; arrow-right / chat-external-link at the end (not in Figma yet)', render: () => <>
    {['ghost', 'secondary', 'tertiary', 'primary'].map(t => (
      <Row key={t} label={t}>
        {states.map(s => <IFS.LinkButton key={s || 'default'} type={t} state={s} href="#scenario-12" onClick={e => e.preventDefault()}>Open scenario</IFS.LinkButton>)}
        <IFS.LinkButton type={t} href="#scenario-12" disabled>Open scenario</IFS.LinkButton>
      </Row>
    ))}
    <Row label="the action happens on another page"><IFS.LinkButton href="#budget" onClick={e => e.preventDefault()}>Edit budget</IFS.LinkButton><IFS.LinkButton href="#budgets" onClick={e => e.preventDefault()}>Go to budgets</IFS.LinkButton></Row>
    <Row label="external (opens in a new tab)"><IFS.LinkButton href="https://www.ifs.com" external>IFS help centre</IFS.LinkButton></Row>
    <Row label="sizes l / m / s">{['l', 'm', 's'].map(z => <IFS.LinkButton key={z} size={z} href="#scenario-12" onClick={e => e.preventDefault()}>Open scenario</IFS.LinkButton>)}</Row>
    <Row label="disabled with a reason"><IFS.LinkButton href="#scenario-12" disabled disabledReason="Only portfolio owners can open draft scenarios">Open draft scenario</IFS.LinkButton></Row>
  </> });

  IFS_GALLERY.push({ name: 'IconButton', figma: 'icon-button (71:4250)', render: () => <>
    {['ghost', 'primary', 'secondary', 'tertiary'].map(t => (
      <Row key={t} label={t}>
        {states.map(s => <IconButton key={s || 'default'} type={t} state={s} icon="system-settings" label="Settings" />)}
        <IconButton type={t} disabled icon="system-settings" label="Settings" />
        <IconButton type={t} shape="circle" icon="system-plus" label="Add" />
      </Row>
    ))}
    <Row label="sizes l / m / s">{['l', 'm', 's'].map(z => <IconButton key={z} type="secondary" size={z} icon="system-settings" label="Settings" />)}</Row>
    {/* 1-I1 (owner Dec 7): a tool toggle that is on (one at a time) = solid fill, no line; hover keeps it */}
    <Row label="tool toggle off / on (hover to see it keep the fill)">
      <IconButton size="m" icon="map-tool-bar-lasso" label="Lasso select" aria-pressed={false} />
      <IconButton size="m" icon="map-tool-bar-lasso" label="Lasso select" aria-pressed state="pressed" />
    </Row>
    {/* Opens a menu (owner Dec 7): the ⋯ More button open = Dark white 20, Light muted purple 500 at 40 */}
    <Row label="opens a menu: rest / open">
      {['ghost', 'tertiary', 'secondary', 'primary'].map(t => <React.Fragment key={t}>
        <IconButton type={t} icon="system-dots-horizont" label="More" aria-haspopup="menu" aria-expanded={false} />
        <IconButton type={t} icon="system-dots-horizont" label="More" aria-haspopup="menu" aria-expanded state="pressed" />
      </React.Fragment>)}
      <IFS.Menu more="More" items={[{ label: 'Rename' }, { label: 'Duplicate' }, { label: 'Delete', destructive: true }]} />
    </Row>
  </> });
}
