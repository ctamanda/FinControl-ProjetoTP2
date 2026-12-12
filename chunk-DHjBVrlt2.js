import{An as eh,Ar as qS,At as Pe,C as DC,Cn as ce,Cr as or,Ct as Ot$1,E as Dt$1,En as di,Er as pi,Et as PC,Fn as fe,Gn as hh,Gr as tt,Hn as gv,Hr as sv,I as Gs,Ir as ry,Jn as iW,K as If,Ln as fv,Nr as ro,O as Ev,On as eW,Qn as jC,Qr as v,Tn as de,Tr as ph,Un as h,V as Hd,Vn as gf,Wr as th,X as JS,Xn as ir,Y as JG,Yn as ii,_n as av,_r as ne,a as A,an as YT,ar as kC,at as La,cr as kS,ct as Lv,dr as li,ei as va,et as KS,fi as xd,fr as lv,gr as nG,gt as Mv,i as $t$1,j as FS,jt as QS,l as Av,li as xC,mn as _s,n as $C,nr as jb,o as AC,pi as xv,rt as LC,st as Le,tt as KT,vr as no,x as Cd,xn as bt,yn as ba,yt as Nv,z as HS}from"./chunk-wIhkhk7S.js";import"./chunk-DQlpyBtC.js";import"./chunk-7jPyCknY.js";import{i as ce$1,r as Nt$1}from"./chunk-CUwW2H_J.js";import{t as n}from"./chunk-mGhGe5x4.js";import{F as l,H as Yt$1,I as e,L as o,N as Fe,P as i,U as mt,h as O,j as x,o as ee}from"./main-QYQ3WX2O.js";import{t as Mt$1}from"./chunk-D4Clxc45.js";import{n as Z,t as L}from"./chunk-CwY1ZcHO.js";import{t as g}from"./chunk-D1y1DQOH.js";import{t as F}from"./chunk-B8PbZWAr.js";import{n as h$1}from"./chunk-T66HCBNg.js";import{t as n$1}from"./chunk-CPbc16GP.js";import{o as _,t as B}from"./chunk-BDFAOdEu.js";import{n as Z$1,t as J}from"./chunk-DnSZHtQk.js";import{s as z}from"./chunk-CcT5s_TV2.js";var gt=[`*`];var nt=(()=>{class r{labelPosition=`after`;static ɵfac=function(o){return new(o||r)};static ɵcmp=Le({type:r,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(o,s){o&2&&bt(`mdc-form-field--align-end`,s.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:gt,decls:1,vars:0,template:function(o,s){o&1&&(ir(),tt(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})}return r})();var ut=[`switch`];var ht=[`*`];function ft(r,a){r&1&&(va(0,`span`,11),ph(),va(1,`svg`,13),av(2,`path`,14),Cd(),va(3,`svg`,15),av(4,`path`,16),Cd()())}var _t=new v(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var K=class{source;checked;constructor(a,e){this.source=a,this.checked=e}};var ae=(()=>{class r{_elementRef=h(de);_focusMonitor=h(gf);_changeDetectorRef=h(ry);defaults=h(_t);_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new K(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=no();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Pe;toggleChange=new Pe;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){h($t$1).load(jb);let e=h(new La(`tabindex`),{optional:!0}),o=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=o.color||`accent`,this.id=this._uniqueId=h(If).getId(`mat-mdc-slide-toggle-`),this.hideIcon=o.hideIcon??!1,this.disabledInteractive=o.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new K(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(o){return new(o||r)};static ɵcmp=Le({type:r,selectors:[[`mat-slide-toggle`]],viewQuery:function(o,s){if(o&1&&gv(ut,5),o&2){let d;KS(d=QS())&&(s._switchElement=d.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(o,s){o&2&&(lv(`id`,s.id),or(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),pi(s.color?`mat-`+s.color:``),bt(`mat-mdc-slide-toggle-focused`,s._focused)(`mat-mdc-slide-toggle-checked`,s.checked)(`mat-slide-toggle-full-width`,s.fullWidth)(`_mat-animation-noopable`,s._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,Dt$1],color:`color`,disabled:[2,`disabled`,`disabled`,Dt$1],fullWidth:[2,`fullWidth`,`fullWidth`,Dt$1],disableRipple:[2,`disableRipple`,`disableRipple`,Dt$1],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:Hd(e)],checked:[2,`checked`,`checked`,Dt$1],hideIcon:[2,`hideIcon`,`hideIcon`,Dt$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Dt$1]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[Lv([{provide:O,useExisting:_s(()=>r),multi:!0},{provide:x,useExisting:r,multi:!0}]),ba],ngContentSelectors:ht,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(o,s){if(o&1&&(ir(),va(0,`div`,1)(1,`button`,2,0),fv(`click`,function(){return s._handleClick()}),av(3,`div`,3)(4,`span`,4),va(5,`span`,5)(6,`span`,6)(7,`span`,7),av(8,`span`,8),Cd(),va(9,`span`,9),av(10,`span`,10),Cd(),li(11,ft,5,0,`span`,11),Cd()()(),va(12,`label`,12),fv(`click`,function(v){return v.stopPropagation()}),tt(13),Cd()()),o&2){let d=JS(2);sv(`labelPosition`,s.labelPosition),ii(),bt(`mdc-switch--selected`,s.checked)(`mdc-switch--unselected`,!s.checked)(`mdc-switch--checked`,s.checked)(`mdc-switch--disabled`,s.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,s.disabledInteractive),sv(`tabIndex`,s.disabled&&!s.disabledInteractive?-1:s.tabIndex)(`disabled`,s.disabled&&!s.disabledInteractive),or(`id`,s.buttonId)(`name`,s.name)(`aria-label`,s.ariaLabel)(`aria-labelledby`,s._getAriaLabelledBy())(`aria-describedby`,s.ariaDescribedby)(`aria-required`,s.required||null)(`aria-checked`,s.checked)(`aria-disabled`,s.disabled&&s.disabledInteractive?`true`:null),ii(9),sv(`matRippleTrigger`,d)(`matRippleDisabled`,s.disableRipple||s.disabled)(`matRippleCentered`,!0),ii(),di(s.hideIcon?-1:11),ii(),sv(`for`,s.buttonId),or(`id`,s._labelId)}},dependencies:[nG,nt],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})}return r})();var at=(()=>{class r{static ɵfac=function(o){return new(o||r)};static ɵmod=fe({type:r});static ɵinj=ce({imports:[ae,ro]})}return r})();var xt=r=>({filtro:r});var lt=r=>[`/admin/usuarios`,r];var vt=r=>({usuario:r});var Ct=()=>({filtro:`SEM_ACESSO_30_DIAS`});var St=()=>({filtro:`SEM_LANCAMENTO`});var yt=r=>({acao:r});var it=(r,a)=>a.mes;var H=(r,a)=>a.id;var Pt=(r,a)=>a.modulo;var wt=(r,a)=>a.rotulo;function Mt(r,a){r&1&&av(0,`mat-progress-bar`,3)}function Ot(r,a){if(r&1&&(va(0,`p`,11),DC(1),Cd()),r&2){let e=qS();ii(),Nv(e.erro())}}function Et(r,a){if(r&1&&(va(0,`div`,56)(1,`div`,50)(2,`span`,58)(3,`mat-icon`),DC(4,`attach_money`),Cd()(),va(5,`span`,52),DC(6,`Receita SaaS (MRR)`),Cd()(),va(7,`span`,53),DC(8),kC(9,`currency`),Cd(),va(10,`span`,54),DC(11),Cd(),va(12,`span`,55),DC(13),Cd()()),r&2){let e=a,o=qS(),s=qS();ii(8),Nv(jC(9,4,e.mrr,`BRL`,`symbol`,`1.2-2`)),ii(3),xd(``,e.totalUsuariosPro,` assinantes Pro × R$ 29,90`),ii(2),Mv(``,s.formatarVariacao(o.ativos.variacao),` `,s.textoPeriodoComparativo())}}function kt(r,a){if(r&1&&(va(0,`div`,16)(1,`div`,49)(2,`div`,50)(3,`span`,51)(4,`mat-icon`),DC(5,`person_outline`),Cd()(),va(6,`span`,52),DC(7,`Usuários ativos no mês`),Cd()(),va(8,`span`,53),DC(9),kC(10,`number`),Cd(),va(11,`span`,54),DC(12),kC(13,`number`),kC(14,`number`),Cd(),va(15,`span`,55),DC(16),Cd()(),li(17,Et,14,9,`div`,56),va(18,`div`,56)(19,`div`,50)(20,`span`,57)(21,`mat-icon`),DC(22,`swap_vert`),Cd()(),va(23,`span`,52),DC(24,`Volume de transações`),Cd()(),va(25,`span`,53),DC(26),Cd(),va(27,`span`,54),DC(28,`Movimentado pelos clientes, não é receita da plataforma`),Cd(),va(29,`span`,55),DC(30),Cd()()()),r&2){let e,o=a,s=qS();ii(9),Nv(LC(10,10,o.ativos.valor)),ii(3),xv(``,PC(13,12,o.ativos.pctAtivos,`1.1-1`),`% das `,LC(14,15,o.ativos.baseAtiva),` contas ativas acessaram em `,o.mes),ii(4),Mv(``,s.formatarVariacao(o.ativos.variacao),` `,s.textoPeriodoComparativo()),ii(),di((e=s.metricasSaas())?17:-1,e),ii(9),Nv(o.volume.valor),ii(4),Mv(``,s.formatarVariacao(o.volume.variacao),` `,s.textoPeriodoComparativo())}}function Nt(r,a){r&1&&(va(0,`div`,19),av(1,`mat-spinner`,59),va(2,`span`),DC(3,`Carregando métricas de receita (SaaS)...`),Cd()())}function At(r,a){if(r&1){let e=HS();va(0,`div`,20)(1,`div`,60)(2,`mat-icon`),DC(3,`error_outline`),Cd(),va(4,`span`),DC(5),Cd()(),va(6,`button`,61),fv(`click`,function(){eh(e);return th(qS().carregarMetricasSaas())}),DC(7,`Tentar novamente`),Cd()()}if(r&2){let e=qS();ii(5),Nv(e.erroMetricas())}}function It(r,a){if(r&1&&(va(0,`div`,21)(1,`div`,62)(2,`div`,63)(3,`span`,64)(4,`mat-icon`),DC(5,`attach_money`),Cd()(),va(6,`span`,65),DC(7,`MRR · Receita Recorrente Mensal`),Cd()(),va(8,`span`,66),DC(9),kC(10,`currency`),Cd(),va(11,`div`,67)(12,`span`),DC(13,`Assinantes Pro `),va(14,`strong`),DC(15),Cd()(),va(16,`span`),DC(17,`Ticket médio `),va(18,`strong`),DC(19),kC(20,`currency`),Cd()(),va(21,`span`),DC(22,`Novas no mês `),va(23,`strong`,68),DC(24),Cd()()()(),va(25,`div`,62)(26,`div`,63)(27,`span`,69)(28,`mat-icon`),DC(29,`trending_up`),Cd()(),va(30,`span`,65),DC(31,`Taxa de conversão (Pro vs Free)`),Cd()(),va(32,`span`,66),DC(33),kC(34,`number`),Cd(),va(35,`div`,70),av(36,`div`,71),Cd(),va(37,`span`,72),DC(38),Cd()(),va(39,`div`,62)(40,`div`,63)(41,`span`,73)(42,`mat-icon`),DC(43,`person_remove`),Cd()(),va(44,`span`,65),DC(45,`Churn · cancelamentos no mês`),Cd()(),va(46,`span`,66),DC(47),kC(48,`number`),Cd(),va(49,`span`,72),DC(50),Cd(),va(51,`span`,74),DC(52,`Calculado sobre a base Pro inicial`),Cd()()()),r&2){let e=a;ii(9),Nv(jC(10,14,e.mrr,`BRL`,`symbol`,`1.2-2`)),ii(6),Nv(e.totalUsuariosPro),ii(4),Nv(jC(20,19,e.ticketMedio,`BRL`,`symbol`,`1.2-2`)),ii(5),xd(`+`,e.novasAssinaturasMes),ii(9),xd(``,PC(34,24,e.taxaConversao,`1.1-2`),`%`),ii(3),Ev(`width`,e.taxaConversao,`%`),ii(2),Mv(``,e.totalUsuariosPro,` Pro de `,e.totalUsuariosPro+e.totalUsuariosFree,` contas pessoais ativas`),ii(9),xd(``,PC(48,27,e.taxaChurn,`1.1-2`),`%`),ii(3),Av(``,e.churn,` `,e.churn===1?`cancelamento`:`cancelamentos`,` de `,e.assinantesInicioMes,` `,e.assinantesInicioMes===1?`assinante`:`assinantes`,` no início do mês`)}}function Dt(r,a){if(r&1&&(va(0,`div`,30)(1,`span`,75),DC(2),Cd(),av(3,`span`,76),Cd()),r&2){let e=a.$implicit;ii(2),Nv(e.contasPessoais),ii(),Ev(`--%NS%cor`,e.ehMesAtualHoje?`#F6C21C`:`#3B1478`)(`height`,e.altura,`%`),sv(`title`,e.contasPessoais+` contas pessoais`)}}function zt(r,a){if(r&1&&(va(0,`span`),DC(1),Cd()),r&2){let e=a.$implicit;bt(`atual`,e.atual),ii(),Nv(e.rotulo)}}function Rt(r,a){if(r&1&&(va(0,`span`,33),DC(1),Cd()),r&2){let e=qS();ii(),Mv(``,e.mes.nome(),` parcial, até dia `,e.diaAtual())}}function Tt(r,a){if(r&1&&(va(0,`section`,34)(1,`div`,25)(2,`h2`),DC(3,`Distribuição da base`),Cd(),va(4,`span`,26),DC(5,`Contas pessoais ativas`),Cd()(),va(6,`div`,77),ph(),va(7,`svg`,78)(8,`g`,79),av(9,`circle`,80)(10,`circle`,81),Cd(),va(11,`text`,82),DC(12),Cd(),va(13,`text`,83),DC(14,`contas ativas`),Cd()(),hh(),va(15,`div`,84)(16,`div`,85),av(17,`span`,86),va(18,`div`,87)(19,`span`,88),DC(20,`Pro`),Cd(),va(21,`span`,89),DC(22),kC(23,`number`),Cd()()(),va(24,`div`,85),av(25,`span`,90),va(26,`div`,87)(27,`span`,88),DC(28,`Free`),Cd(),va(29,`span`,89),DC(30),kC(31,`number`),Cd()()()()()()),r&2){let e=a;ii(7),or(`aria-label`,`Free `+e.free+` contas; Pro `+e.pro+` contas`),ii(3),or(`stroke-dasharray`,e.dashArrayPro+` 326.73`),ii(2),Nv(e.total),ii(10),xv(``,e.pro,` `,e.pro===1?`conta`:`contas`,` · `,PC(23,9,e.pctPro,`1.1-1`),`%`),ii(8),xv(``,e.free,` `,e.free===1?`conta`:`contas`,` · `,PC(31,12,e.pctFree,`1.1-1`),`%`)}}function Lt(r,a){if(r&1&&(va(0,`div`,38)(1,`div`,91)(2,`span`,92)(3,`mat-icon`),DC(4,`remove`),Cd()(),va(5,`div`,93)(6,`span`,94),DC(7,`Volume de custos`),Cd(),va(8,`span`,95),DC(9),kC(10,`currency`),Cd(),va(11,`span`,96),DC(12),kC(13,`number`),Cd(),va(14,`span`,96),DC(15),Cd()()(),va(16,`div`,91)(17,`span`,97)(18,`mat-icon`),DC(19,`add`),Cd()(),va(20,`div`,93)(21,`span`,94),DC(22,`Volume de receitas`),Cd(),va(23,`span`,98),DC(24),kC(25,`currency`),Cd(),va(26,`span`,96),DC(27),kC(28,`number`),Cd(),va(29,`span`,96),DC(30),Cd()()(),va(31,`div`,91)(32,`span`,99)(33,`mat-icon`),DC(34,`swap_vert`),Cd()(),va(35,`div`,93)(36,`span`,94),DC(37,`Volume total`),Cd(),va(38,`span`,100),DC(39),kC(40,`currency`),Cd(),va(41,`span`,96),DC(42),kC(43,`number`),Cd(),va(44,`span`,96),DC(45),Cd()()()()),r&2){let e=a,o=qS();ii(9),Nv(jC(10,12,e.volumeCustos.valorCompleto,`BRL`,`symbol`,`1.2-2`)),ii(3),xd(``,LC(13,17,e.custos.valor),` despesas registradas`),ii(3),Mv(``,o.formatarVariacao(e.volumeCustos.variacao),` `,o.textoPeriodoComparativo()),ii(9),Nv(jC(25,19,e.volumeReceitas.valorCompleto,`BRL`,`symbol`,`1.2-2`)),ii(3),xd(``,LC(28,24,e.receitas.valor),` receitas registradas`),ii(3),Mv(``,o.formatarVariacao(e.volumeReceitas.variacao),` `,o.textoPeriodoComparativo()),ii(9),Nv(jC(40,26,e.volume.valorCompleto,`BRL`,`symbol`,`1.2-2`)),ii(3),xd(``,LC(43,31,e.lancamentos.valor),` lançamentos no mês`),ii(3),Mv(``,o.formatarVariacao(e.volume.variacao),` `,o.textoPeriodoComparativo())}}function Ft(r,a){if(r&1){let e=HS();va(0,`button`,101),fv(`click`,function(){let s=eh(e).$implicit;return th(qS().aba.set(s.id))}),DC(1),Cd()}if(r&2){let e=a.$implicit,o=qS();bt(`ativa`,o.aba()===e.id),or(`aria-selected`,o.aba()===e.id),ii(),xd(` `,e.rotulo,` `)}}function Bt(r,a){r&1&&(va(0,`span`,112),DC(1,`Admin`),Cd())}function Vt(r,a){r&1&&(va(0,`span`,113),DC(1,`Pro`),Cd())}function Ut(r,a){r&1&&(va(0,`span`,114),DC(1,`Free`),Cd())}function $t(r,a){if(r&1&&(va(0,`a`,121)(1,`mat-icon`),DC(2,`receipt_long`),Cd()()),r&2){let e=qS().$implicit;sv(`queryParams`,AC(1,vt,e.id))}}function qt(r,a){if(r&1){let e=HS();va(0,`button`,123),fv(`click`,function(){eh(e);let s=qS().$implicit;return th(qS(2).excluir(s))}),va(1,`mat-icon`),DC(2,`delete_outline`),Cd()()}}function jt(r,a){if(r&1){let e=HS();va(0,`tr`)(1,`td`)(2,`div`,108)(3,`span`,109),DC(4),Cd(),va(5,`div`,110),DC(6),va(7,`span`,111),DC(8),Cd()()()(),va(9,`td`),li(10,Bt,2,0,`span`,112)(11,Vt,2,0,`span`,113)(12,Ut,2,0,`span`,114),Cd(),va(13,`td`,115),av(14,`span`,116),DC(15),Cd(),va(16,`td`,117),DC(17),Cd(),va(18,`td`,117),DC(19),Cd(),va(20,`td`)(21,`div`,118)(22,`mat-slide-toggle`,119,1),fv(`change`,function(){let s=eh(e).$implicit,d=JS(23);return th(qS(2).alterarAtivo(s,d))}),Cd(),va(24,`span`),DC(25),Cd()()(),va(26,`td`,104)(27,`a`,120)(28,`mat-icon`),DC(29,`edit`),Cd()(),li(30,$t,3,3,`a`,121),li(31,qt,3,0,`button`,122),Cd()()}if(r&2){let e=a.$implicit,o=qS(2);ii(4),Nv(o.iniciais(e.nome)),ii(2),Nv(e.nome),ii(2),Nv(e.email),ii(2),di(e.role===`SUPER_ADMIN`?10:e.plano===`Pro`?11:12),ii(4),Ev(`background`,o.corPerfil(e.role)),ii(),Nv(o.rotulosRole[e.role]),ii(2),Nv(e.ultimoAcesso?o.quando(e.ultimoAcesso):`Ainda não entrou`),ii(2),Nv(o.quando(e.dataCadastro)),ii(3),sv(`checked`,e.ativo)(`disabled`,e.id===o.eu()?.id),or(`aria-label`,(e.ativo?`Desativar `:`Reativar `)+e.nome),ii(3),Nv(e.ativo?`Ativo`:`Inativo`),ii(2),sv(`routerLink`,AC(16,lt,e.id)),ii(3),di(e.role===`PESSOAL`?30:-1),ii(),di(e.id!==o.eu()?.id?31:-1)}}function Ht(r,a){if(r&1){let e=HS();va(0,`li`)(1,`span`,124),DC(2),Cd(),va(3,`a`,125)(4,`strong`),DC(5),Cd(),va(6,`span`),av(7,`span`,116),DC(8),Cd()(),va(9,`mat-slide-toggle`,119,2),fv(`change`,function(){let s=eh(e).$implicit,d=JS(10);return th(qS(2).alterarAtivo(s,d))}),Cd()()}if(r&2){let e=a.$implicit,o=qS(2);ii(2),Nv(o.iniciais(e.nome)),ii(),sv(`routerLink`,AC(10,lt,e.id)),ii(2),Nv(e.nome),ii(2),Ev(`background`,o.corPerfil(e.role)),ii(),Mv(` `,e.plano??`Free`,` · `,e.ultimoAcesso?`Acesso: `+o.quando(e.ultimoAcesso):`Ainda não entrou`),ii(),sv(`checked`,e.ativo)(`disabled`,e.id===o.eu()?.id),or(`aria-label`,(e.ativo?`Desativar `:`Reativar `)+e.nome)}}function Gt(r,a){if(r&1&&(va(0,`div`,102)(1,`table`,103)(2,`thead`)(3,`tr`)(4,`th`),DC(5,`Usuário`),Cd(),va(6,`th`),DC(7,`Plano`),Cd(),va(8,`th`),DC(9,`Perfil`),Cd(),va(10,`th`),DC(11,`Último acesso`),Cd(),va(12,`th`),DC(13,`Cadastro`),Cd(),va(14,`th`),DC(15,`Status`),Cd(),va(16,`th`,104),DC(17,`Ações`),Cd()()(),va(18,`tbody`),kS(19,jt,32,18,`tr`,null,H),Cd()()(),va(21,`ul`,105),kS(22,Ht,11,12,`li`,null,H),Cd(),va(24,`p`,106)(25,`a`,107),DC(26),kC(27,`number`),Cd()()),r&2){let e=qS();ii(19),FS(e.usuarios()),ii(3),FS(e.usuarios()),ii(3),sv(`queryParams`,AC(4,xt,e.aba())),ii(),xd(`Ver todos os `,LC(27,2,e.totalUsuarios()),` usuários`)}}function Xt(r,a){r&1&&(va(0,`p`,43),DC(1,`Nenhum usuário neste filtro.`),Cd())}function Qt(r,a){r&1&&(va(0,`span`,134),DC(1,`em breve`),Cd())}function Wt(r,a){if(r&1&&av(0,`span`,139),r&2){let e=qS().$implicit;Ev(`width`,e.pctDados,`%`)}}function Jt(r,a){if(r&1&&(va(0,`li`)(1,`span`,132)(2,`mat-icon`),DC(3),Cd()(),va(4,`span`,133),DC(5),li(6,Qt,2,0,`span`,134),Cd(),va(7,`span`,135),av(8,`span`,136),li(9,Wt,1,2,`span`,137),Cd(),va(10,`span`,138),DC(11),kC(12,`number`),Cd()()),r&2){let e=a.$implicit,o=qS();bt(`em-breve`,!e.info.disponivel),ii(3),Nv(e.info.icone),ii(2),xd(` `,e.info.rotulo,` `),ii(),di(e.info.disponivel?-1:6),ii(),sv(`matTooltip`,e.ligados+` de `+o.totais.contasPessoaisAtivas+` contas ligaram`+(e.comDados!==null?` · `+e.comDados+` já têm dados`:``)),ii(),Ev(`width`,e.pctLigados,`%`),ii(),di(e.pctDados!==null?9:-1),ii(2),xd(``,PC(12,10,e.pctLigados,`1.0-0`),`%`)}}function Yt(r,a){if(r&1&&(va(0,`section`,44)(1,`div`,25)(2,`h2`),DC(3,`Uso dos módulos`),Cd(),va(4,`span`,26),DC(5),kC(6,`number`),Cd()(),va(7,`div`,126)(8,`span`),av(9,`span`,127),DC(10,`Ligado na conta`),Cd(),va(11,`span`),av(12,`span`,128),DC(13,`Já tem dados`),Cd()(),va(14,`ul`,129),kS(15,Jt,13,13,`li`,130,Pt),Cd(),va(17,`p`,131),DC(18,`"Já tem dados" conta quem lançou receitas/despesas, cadastrou conta além da Carteira ou criou categoria própria. Dashboard e os módulos "em breve" não guardam dados para contar.`),Cd()()),r&2){let e=qS();ii(5),xd(``,LC(6,1,a.totais.contasPessoaisAtivas),` contas pessoais ativas`),ii(10),FS(e.modulos())}}function Zt(r,a){if(r&1&&(va(0,`a`,158)(1,`mat-icon`,149),DC(2),Cd(),va(3,`strong`,150),DC(4),kC(5,`number`),Cd(),va(6,`span`,151),DC(7),Cd()()),r&2){let e=a.$implicit;bt(`alerta`,e.alerta&&e.valor>0),sv(`queryParams`,AC(8,yt,e.acao)),ii(2),Nv(e.icone),ii(2),Nv(LC(5,6,e.valor)),ii(3),Nv(e.rotulo)}}function Kt(r,a){r&1&&(va(0,`span`,134),DC(1,`inativa`),Cd())}function en(r,a){if(r&1&&(va(0,`li`),av(1,`app-icone-categoria`,162),va(2,`div`,163)(3,`div`,164)(4,`span`,165),DC(5),li(6,Kt,2,0,`span`,134),Cd(),va(7,`strong`),DC(8),kC(9,`number`),Cd()(),va(10,`span`,166),av(11,`span`,167),Cd(),va(12,`span`,168),DC(13),Cd()()()),r&2){let e=a.$implicit;ii(),sv(`categoria`,e)(`tamanho`,34),ii(4),Nv(e.nome),ii(),di(e.ativo?-1:6),ii(2),Nv(LC(9,11,e.lancamentos)),ii(3),Ev(`width`,e.pct,`%`)(`background`,e.cor||`#3b1478`),ii(2),Mv(``,e.usuarios,` `,e.usuarios===1?`usuário`:`usuários`)}}function tn(r,a){if(r&1&&(va(0,`section`,157)(1,`div`,25)(2,`h2`),DC(3,`Categorias padrão mais usadas`),Cd(),va(4,`a`,159),DC(5,`Gerenciar`),Cd()(),va(6,`p`,160),DC(7),Cd(),va(8,`ul`,161),kS(9,en,14,13,`li`,null,H),Cd()()),r&2){let e=qS(2);ii(7),xd(`Lançamentos em `,e.mes.nome().toLowerCase(),`, somando as cópias de todas as contas.`),ii(2),FS(e.categorias())}}function nn(r,a){if(r&1&&(va(0,`section`,140)(1,`div`,25)(2,`h2`),DC(3,`Base de usuários`),Cd(),va(4,`a`,141),DC(5,`Ver usuários`),Cd()(),va(6,`div`,142)(7,`a`,143)(8,`mat-icon`,144),DC(9,`groups`),Cd(),va(10,`div`)(11,`strong`,145),DC(12),kC(13,`number`),Cd(),va(14,`span`,146),DC(15),kC(16,`number`),kC(17,`number`),Cd()()()(),va(18,`div`,147)(19,`a`,148)(20,`mat-icon`,149),DC(21,`bedtime`),Cd(),va(22,`strong`,150),DC(23),kC(24,`number`),Cd(),va(25,`span`,151),DC(26,`Pararam de usar (30+ dias sem entrar)`),Cd()(),va(27,`a`,148)(28,`mat-icon`,149),DC(29,`hourglass_empty`),Cd(),va(30,`strong`,150),DC(31),kC(32,`number`),Cd(),va(33,`span`,151),DC(34,`Cadastraram e nunca lançaram`),Cd()()(),va(35,`p`,152),DC(36,`Contas pessoais ativas, situação de hoje.`),Cd()(),va(37,`section`,153)(38,`div`,25)(39,`h2`),DC(40,`Segurança`),Cd(),va(41,`a`,154),DC(42,`Ver auditoria`),Cd()(),va(43,`div`,155),kS(44,Zt,8,10,`a`,156,wt),Cd()(),li(46,tn,11,1,`section`,157)),r&2){let e=a,o=qS();ii(12),Nv(LC(13,8,e.totais.usuarios)),ii(3),Mv(`usuários no total · `,LC(16,10,e.totais.ativos),` ativos · `,LC(17,12,e.totais.inativos),` inativos`),ii(4),sv(`queryParams`,xC(18,Ct)),ii(4),Nv(LC(24,14,e.engajamento.semAcesso30Dias)),ii(4),sv(`queryParams`,xC(19,St)),ii(4),Nv(LC(32,16,e.engajamento.nuncaLancaram)),ii(13),FS(o.seguranca()),ii(2),di(o.categorias().length?46:-1)}}function an(r,a){if(r&1&&(va(0,`li`),av(1,`span`,116),va(2,`div`)(3,`p`)(4,`strong`),DC(5),Cd(),DC(6),Cd(),va(7,`span`),DC(8),Cd()()()),r&2){let e=a.$implicit,o=qS(2);ii(),Ev(`background`,o.corAuditoria(e.acao)),ii(4),Nv(e.autorEmail),ii(),xd(` `,o.frase(e)),ii(2),Nv(o.quando(e.dataHora))}}function on(r,a){if(r&1&&(va(0,`section`,48)(1,`div`,25)(2,`h2`),DC(3,`Últimas ações no sistema`),Cd(),va(4,`a`,154),DC(5,`Ver todas`),Cd()(),va(6,`ul`,169),kS(7,an,9,5,`li`,null,H),Cd()()),r&2){let e=qS();ii(7),FS(e.auditoria())}}var ot=[`Jan`,`Fev`,`Mar`,`Abr`,`Mai`,`Jun`,`Jul`,`Ago`,`Set`,`Out`,`Nov`,`Dez`];var rt=23;var rn=[{id:`TODOS`,rotulo:`Todos`},{id:`ATIVOS`,rotulo:`Ativos`},{id:`INATIVOS`,rotulo:`Inativos`},{id:`PRO`,rotulo:`Pro`},{id:`ADMINS`,rotulo:`Administradores`}];var cn={USUARIO_CRIADO:`criou`,USUARIO_ALTERADO:`alterou`,PERFIL_ALTERADO:`alterou o perfil de`,USUARIO_ATIVADO:`reativou`,USUARIO_DESATIVADO:`desativou`,USUARIO_EXCLUIDO:`excluiu`,CATEGORIA_PADRAO_CRIADA:`criou a categoria padrão`,CATEGORIA_PADRAO_ALTERADA:`alterou a categoria padrão`,CATEGORIA_PADRAO_ATIVADA:`ativou a categoria padrão`,CATEGORIA_PADRAO_DESATIVADA:`desativou a categoria padrão`,CONSULTA_TRANSACOES:`consultou`,DADOS_PESSOAIS_ALTERADOS:`alterou os dados pessoais de`,SENHA_ALTERADA:`trocou a senha de`,EMAIL_ALTERADO:`trocou o e-mail de acesso de`,SESSOES_ENCERRADAS:`encerrou as sessões de`,CONTA_BLOQUEADA:`errou a senha várias vezes; bloqueado temporariamente:`,CONTA_DESBLOQUEADA:`desbloqueou`,SENHA_PROVISORIA_GERADA:`gerou uma senha provisória para`};var ct={DADOS_PESSOAIS_ALTERADOS:`alterou os próprios dados pessoais`,SENHA_ALTERADA:`trocou a própria senha`,EMAIL_ALTERADO:`trocou o e-mail de acesso`,SESSOES_ENCERRADAS:`saiu de todos os dispositivos`,CONTA_BLOQUEADA:`errou a senha 5 vezes e teve a conta bloqueada por 15 minutos`};var st=class r{adminService=h(g);dialog=h(ee);snack=h(Mt$1);router=h(ce$1);mes=h(l);eu=h(n).perfil;iniciais=Fe;abas=rn;rotulosRole=e;painel=Ot$1(null);auditoria=Ot$1([]);usuarios=Ot$1([]);totalUsuarios=Ot$1(0);aba=Ot$1(`TODOS`);carregando=Ot$1(!0);erro=Ot$1(``);metricasSaas=Ot$1(null);carregandoMetricas=Ot$1(!1);erroMetricas=Ot$1(``);diaAtual=Ot$1(new Date().getDate());consulta;consultaMetricas;constructor(){this.mes.mesesAnteriores.set(rt),(this.mes.chave()<i(new Date,-rt)||this.mes.chave()>i(new Date))&&this.mes.irParaAtual(),Gs(()=>this.carregarPainel(this.mes.chave())),Gs(()=>this.carregarUsuarios(this.aba())),Gs(()=>this.carregarMetricasSaas(this.mes.chave())),this.recarregarAuditoria()}ngOnDestroy(){this.consulta?.unsubscribe(),this.consultaMetricas?.unsubscribe(),this.mes.mesesAnteriores.set(null)}isMesAtual=$C(()=>this.mes.chave()===i(new Date));textoPeriodoComparativo=$C(()=>{let a=new Date;if(this.isMesAtual()){let o=ot[new Date(a.getFullYear(),a.getMonth()-1,1).getMonth()].toLowerCase();return`vs. 1 a ${a.getDate()} de ${o}`}return`vs. mês anterior`});subtituloPagina=$C(()=>{let a=new Date;if(this.isMesAtual())return`Dados at\xE9 ${String(a.getDate()).padStart(2,`0`)}/${String(a.getMonth()+1).padStart(2,`0`)}/${a.getFullYear()} \xB7 compara\xE7\xF5es com o mesmo per\xEDodo do m\xEAs anterior`;return`Dados consolidados de ${this.mes.rotulo()} \xB7 compara\xE7\xF5es com o m\xEAs anterior`});indicadores=$C(()=>{let a=this.painel();if(!a)return null;let e=this.mes.nome().toLowerCase(),o=Number(a.volume.atual),s=Number(a.volume.anterior),d=Number(a.volumeCustos?.atual??0),v=Number(a.volumeCustos?.anterior??0),k=Number(a.volumeReceitas?.atual??0),F=Number(a.volumeReceitas?.anterior??0),B=a.usuariosAtivos.atual,dt=a.usuariosAtivos.anterior,pt=B/(a.totais.contasPessoaisAtivas||1)*100;return{ativos:{valor:B,variacao:_(B,dt),pctAtivos:pt,baseAtiva:a.totais.contasPessoaisAtivas},novos:{valor:a.novosCadastros.atual,variacao:_(a.novosCadastros.atual,a.novosCadastros.anterior)},lancamentos:{valor:a.lancamentos.atual,variacao:_(a.lancamentos.atual,a.lancamentos.anterior)},volume:{valor:ie(o),valorCompleto:o,variacao:_(o,s)},volumeCustos:{valor:ie(d),valorCompleto:d,variacao:_(d,v)},volumeReceitas:{valor:ie(k),valorCompleto:k,variacao:_(k,F)},custos:{valor:a.custos?.atual??0,variacao:_(a.custos?.atual??0,a.custos?.anterior??0)},receitas:{valor:a.receitas?.atual??0,variacao:_(a.receitas?.atual??0,a.receitas?.anterior??0)},mes:e}});cadastros=$C(()=>{let a=this.painel()?.cadastrosPorMes??[],e=B(Math.max(0,...a.map(s=>s.contasPessoais))),o=i(new Date);return{maior:e,meses:a.map(s=>ne(A({},s),{rotulo:ot[Number(s.mes.slice(5,7))-1],altura:e>0?s.contasPessoais/e*100:0,atual:s.mes===this.mes.chave(),ehMesAtualHoje:s.mes===o}))}});donutData=$C(()=>{let a=this.metricasSaas();if(!a)return null;let e=a.totalUsuariosPro,o=a.totalUsuariosFree,s=e+o||1,d=e/s*100,v=o/s*100,F=Math.round(d/100*326.73);return{pro:e,free:o,total:e+o,pctPro:d,pctFree:v,dashArrayPro:F}});modulos=$C(()=>{let a=this.painel();if(!a)return[];let e=Math.max(1,a.totais.contasPessoaisAtivas);return a.modulos.map(o$1=>ne(A({},o$1),{info:o[o$1.modulo],pctLigados:o$1.ligados/e*100,pctDados:o$1.comDados===null?null:o$1.comDados/e*100}))});categorias=$C(()=>{let a=(this.painel()?.categoriasPadrao??[]).filter(o=>o.ativo||o.lancamentos>0).slice(0,6),e=Math.max(1,...a.map(o=>o.lancamentos));return a.map(o=>ne(A({},o),{pct:o.lancamentos/e*100}))});seguranca=$C(()=>{let a=this.painel()?.seguranca;return a?[{valor:a.contasBloqueadasHoje,rotulo:`Contas bloqueadas hoje`,icone:`lock_clock`,acao:`CONTA_BLOQUEADA`,alerta:!0},{valor:a.senhasTrocadasSemana,rotulo:`Senhas trocadas (7 dias)`,icone:`password`,acao:`SENHA_ALTERADA`,alerta:!1},{valor:a.sessoesEncerradasSemana,rotulo:`Sessões encerradas (7 dias)`,icone:`devices_off`,acao:`SESSOES_ENCERRADAS`,alerta:!1},{valor:a.emailsTrocadosSemana,rotulo:`E-mails trocados (7 dias)`,icone:`alternate_email`,acao:`EMAIL_ALTERADO`,alerta:!1}]:[]});carregarPainel(a){this.consulta?.unsubscribe(),this.carregando.set(!0),this.consulta=this.adminService.painel(a).subscribe({next:e=>{this.painel.set(e),this.erro.set(``),this.carregando.set(!1)},error:e=>{this.erro.set(iW(e,`Erro ao carregar os indicadores.`)),this.carregando.set(!1)}})}carregarUsuarios(a){let e=a===`ADMINS`?{role:`SUPER_ADMIN`}:a===`ATIVOS`?{ativo:!0}:a===`INATIVOS`?{ativo:!1}:{};this.adminService.listarUsuarios(e,0,20).subscribe({next:o=>{let s=o.items;a===`PRO`&&(s=s.filter(d=>d.plano===`Pro`)),this.usuarios.set(s.slice(0,5)),this.totalUsuarios.set(a===`PRO`?s.length:o.totalItems)},error:()=>this.usuarios.set([])})}recarregarAuditoria(){this.adminService.listarAuditoria({},0,5).subscribe({next:a=>this.auditoria.set(a.items),error:()=>{}})}carregarMetricasSaas(a=this.mes.chave()){this.consultaMetricas?.unsubscribe(),this.carregandoMetricas.set(!0),this.erroMetricas.set(``),this.consultaMetricas=this.adminService.buscarMetricasSaas(a).subscribe({next:e=>{this.metricasSaas.set(e),this.carregandoMetricas.set(!1)},error:e=>{this.erroMetricas.set(iW(e,`Erro ao carregar métricas SaaS.`)),this.carregandoMetricas.set(!1)}})}buscar(a){let e=a.trim();e&&this.router.navigate([`/admin/usuarios`],{queryParams:{busca:e}})}alterarAtivo(a,e){let o=!a.ativo;F(this.dialog,{titulo:o?`Reativar usuário`:`Desativar usuário`,mensagem:o?`${a.nome} volta a entrar no FinControl.`:`${a.nome} perde o acesso na hora, inclusive nas sess\xF5es j\xE1 abertas. O cadastro e o hist\xF3rico continuam guardados.`,confirmar:o?`Reativar`:`Desativar`}).subscribe(s=>{if(!s){e.checked=a.ativo;return}this.adminService.alterarAtivoUsuario(a.id,o).subscribe({next:()=>{this.avisar(o?`Usuário reativado.`:`Usuário desativado.`),this.carregarUsuarios(this.aba()),this.carregarPainel(this.mes.chave()),this.recarregarAuditoria()},error:d=>{e.checked=a.ativo,this.avisar(iW(d,`Não foi possível alterar o usuário.`))}})})}excluir(a){F(this.dialog,{titulo:`Excluir usuário`,mensagem:`Excluir ${a.nome}? S\xF3 \xE9 poss\xEDvel para quem n\xE3o tem hist\xF3rico (lan\xE7amentos ou a\xE7\xF5es na auditoria); nesse caso, desative.`}).subscribe(e=>{e&&this.adminService.excluirUsuario(a.id).subscribe({next:()=>{this.avisar(`Usuário excluído.`),this.carregarUsuarios(this.aba()),this.carregarPainel(this.mes.chave()),this.recarregarAuditoria()},error:o=>this.avisar(iW(o,`Não foi possível excluir.`))})})}formatarVariacao(a){if(a==null)return``;return`${a>0?`↗`:a<0?`↘`:``} ${Math.abs(a).toLocaleString(`pt-BR`,{minimumFractionDigits:1,maximumFractionDigits:1})}%`}frase(a){if(ct[a.acao]&&a.alvo?.includes(`(${a.autorEmail})`))return ct[a.acao];let e=a.alvo?a.alvo.charAt(0).toLowerCase()+a.alvo.slice(1):``;return`${cn[a.acao]??a.acao.toLowerCase().replaceAll(`_`,` `)} ${e}`.trim()}corAuditoria(a){return/DESATIV|EXCLU|BLOQUEADA/.test(a)?`#d0343f`:a.startsWith(`CONSULTA`)?`#2563c9`:a.startsWith(`CATEGORIA`)?`#3b1478`:`#f5c518`}quando(a){if(!a)return`—`;let e=a.slice(0,10),o=a.slice(11,16),s=new Date;return s.setDate(s.getDate()-1),e===n$1()?o?`Hoje, ${o}`:`Hoje`:e===`${i(s)}-${String(s.getDate()).padStart(2,`0`)}`?o?`Ontem, ${o}`:`Ontem`:`${e.slice(8,10)}/${e.slice(5,7)}/${e.slice(0,4)}`}corPerfil(a){return a===`SUPER_ADMIN`?`#f5c518`:`#3b1478`}avisar(a){this.snack.open(a,`Ok`,{duration:4e3,verticalPosition:`top`})}static ɵfac=function(e){return new(e||r)};static ɵcmp=Le({type:r,selectors:[[`app-admin-painel`]],decls:82,vars:20,consts:[[`termo`,``],[`t`,``],[`tc`,``],[`mode`,`indeterminate`,1,`carregando`],[1,`conteudo-celular`],[1,`cabecalho-pagina`,`so-computador`],[1,`titulos-cabecalho`],[1,`titulo-pagina`],[1,`subtitulo-pagina`],[1,`cabeca-celular`,`so-celular`],[1,`sobre`],[1,`cartao`,`vazio`,`erro`],[1,`painel`],[1,`col-principal`],[1,`secao-visao-geral`],[1,`titulo-secao`],[1,`grid-visao-geral`,`c-indicadores`],[1,`secao-saas`,`c-saas`],[1,`header-com-badge`],[1,`loading-saas`,`cartao`],[1,`erro-saas`],[1,`grid-saas`],[1,`secao-usuarios`],[1,`grid-usuarios-metricas`],[1,`cartao`,`c-cadastros`],[1,`cartao-cabeca`],[1,`discreto`],[`role`,`img`,`aria-label`,`Novos cadastros de contas pessoais nos últimos 6 meses`,1,`grafico`],[1,`eixo-y`],[1,`area`],[1,`mes-col`],[1,`rotulos-x`],[3,`atual`],[1,`legenda-parcial`],[`aria-label`,`Distribuição da base de usuários`,1,`cartao`,`c-assinantes`],[1,`secao-transacoes`],[1,`header-transacoes`],[1,`subtitulo-secao`],[1,`grid-transacoes`,`c-indicadores-transacoes`],[1,`cartao`,`c-usuarios`],[`role`,`tablist`,1,`abas`,`claras`,`so-computador`],[`type`,`button`,`role`,`tab`,3,`ativa`],[`routerLink`,`/admin/usuarios`,1,`link`,`so-celular`],[1,`vazio`],[1,`cartao`,`c-modulos`],[1,`col-lateral`],[1,`cartao`,`busca-admin`,`c-busca`,3,`submit`],[`type`,`search`,`placeholder`,`Buscar usuário por nome ou e-mail`,`aria-label`,`Buscar usuário por nome ou e-mail`],[1,`cartao`,`c-auditoria`],[1,`card-hero`,`destaque`],[1,`card-hero-topo`],[1,`card-hero-icone`],[1,`card-hero-rotulo`],[1,`card-hero-valor`],[1,`card-hero-sub`],[1,`card-hero-variacao`],[1,`card-hero`,`branco`],[1,`card-hero-icone`,`cinza`],[1,`card-hero-icone`,`roxo`],[`diameter`,`36`],[1,`msg-container`],[`type`,`button`,1,`btn-tentar-novamente`,3,`click`],[1,`card-metrica-branca`],[1,`card-metrica-topo`],[1,`icone-avatar`,`mrr`],[1,`card-metrica-sub`],[1,`card-metrica-valor`],[1,`card-mrr-footer`],[1,`texto-sucesso`],[1,`icone-avatar`,`conversao`],[1,`barra-conversao-trilha`],[1,`barra-conversao-fill`],[1,`card-metrica-detalhe`],[1,`icone-avatar`,`churn`],[1,`card-metrica-variacao`,`texto-sucesso`],[1,`valor-col`],[1,`col`,`larga`,3,`title`],[1,`grafico-donut-container`],[`width`,`180`,`height`,`180`,`viewBox`,`0 0 140 140`,`role`,`img`],[`transform`,`rotate(-90 70 70)`,`fill`,`none`,`stroke-width`,`18`],[`cx`,`70`,`cy`,`70`,`r`,`52`,`stroke`,`#D5CBEF`],[`cx`,`70`,`cy`,`70`,`r`,`52`,`stroke`,`#3B1478`],[`x`,`70`,`y`,`66`,`text-anchor`,`middle`,`font-family`,`Roboto, system-ui, sans-serif`,`font-size`,`18`,`font-weight`,`700`,`fill`,`#26213A`],[`x`,`70`,`y`,`82`,`text-anchor`,`middle`,`font-family`,`Roboto, system-ui, sans-serif`,`font-size`,`10`,`fill`,`#6E6882`],[1,`donut-legenda`],[1,`donut-legenda-item`],[1,`donut-legenda-cor`,2,`background`,`#3B1478`],[1,`donut-legenda-info`],[1,`donut-legenda-titulo`],[1,`donut-legenda-sub`],[1,`donut-legenda-cor`,2,`background`,`#D5CBEF`],[1,`card-transacao`],[1,`card-transacao-icone`,`custos`],[1,`card-transacao-conteudo`],[1,`card-transacao-rotulo`],[1,`card-transacao-valor`,`custos`],[1,`card-transacao-detalhe`],[1,`card-transacao-icone`,`receitas`],[1,`card-transacao-valor`,`receitas`],[1,`card-transacao-icone`,`total`],[1,`card-transacao-valor`,`total`],[`type`,`button`,`role`,`tab`,3,`click`],[1,`tabela-rolagem`,`so-computador`],[1,`tabela`],[1,`num`],[1,`agenda`,`so-celular`],[1,`rodape-cartao`,`so-computador`],[`routerLink`,`/admin/usuarios`,1,`link-roxo`,3,`queryParams`],[1,`pessoa`],[1,`sigla`,`cinza`],[1,`quem`],[1,`sub`],[1,`badge-plano-tab`,`admin`],[1,`badge-plano-tab`,`pro`],[1,`badge-plano-tab`,`free`],[1,`perfil`],[1,`bolinha`],[1,`cinza`],[1,`toggle`],[3,`change`,`checked`,`disabled`],[`matTooltip`,`Editar`,`aria-label`,`Editar`,1,`acao-icone`,3,`routerLink`],[`routerLink`,`/admin/transacoes`,`matTooltip`,`Ver lançamentos (fica na auditoria)`,`aria-label`,`Ver lançamentos`,1,`acao-icone`,3,`queryParams`],[`type`,`button`,`matTooltip`,`Excluir`,`aria-label`,`Excluir`,1,`acao-icone`],[`type`,`button`,`matTooltip`,`Excluir`,`aria-label`,`Excluir`,1,`acao-icone`,3,`click`],[1,`sigla`,`grande`],[1,`info`,`link-linha`,3,`routerLink`],[1,`legenda`,`legenda-modulos`],[1,`bolinha`,2,`background`,`#3b1478`],[1,`bolinha`,2,`background`,`#f5c518`],[1,`modulos`],[3,`em-breve`],[1,`nota`],[1,`mod-icone`],[1,`mod-nome`],[1,`selo`],[1,`mod-trilha`,3,`matTooltip`],[1,`mod-barra`,`ligado`],[1,`mod-barra`,`dados`,3,`width`],[1,`mod-pct`],[1,`mod-barra`,`dados`],[1,`cartao`,`c-base`],[`routerLink`,`/admin/usuarios`,1,`link`],[2,`margin-bottom`,`12px`],[`routerLink`,`/admin/usuarios`,1,`seg-item`,`largo`,2,`display`,`flex`,`align-items`,`center`,`gap`,`12px`,`padding`,`16px`,`border-radius`,`12px`,`background`,`#f7f5fc`],[2,`color`,`var(--fc-roxo)`],[2,`font-size`,`24px`,`display`,`block`,`line-height`,`1.1`],[2,`font-size`,`13px`,`color`,`var(--fc-muted)`],[2,`display`,`grid`,`grid-template-columns`,`1fr 1fr`,`gap`,`12px`,`margin-bottom`,`16px`],[`routerLink`,`/admin/usuarios`,1,`seg-item`,2,`display`,`flex`,`flex-direction`,`column`,`padding`,`16px`,`border-radius`,`12px`,`background`,`#f7f5fc`,3,`queryParams`],[2,`color`,`var(--fc-roxo)`,`margin-bottom`,`4px`],[2,`font-size`,`24px`,`line-height`,`1.1`],[2,`font-size`,`12px`,`color`,`var(--fc-muted)`,`margin-top`,`4px`,`line-height`,`1.3`],[1,`sub-cartao`,2,`font-size`,`12px`,`color`,`var(--fc-muted)`],[1,`cartao`,`c-seguranca`],[`routerLink`,`/admin/auditoria`,1,`link`],[2,`display`,`grid`,`grid-template-columns`,`1fr 1fr`,`gap`,`12px`],[`routerLink`,`/admin/auditoria`,1,`seg-item`,2,`display`,`flex`,`flex-direction`,`column`,`padding`,`16px`,`border-radius`,`12px`,`background`,`#f7f5fc`,3,`alerta`,`queryParams`],[1,`cartao`,`c-categorias`],[`routerLink`,`/admin/auditoria`,1,`seg-item`,2,`display`,`flex`,`flex-direction`,`column`,`padding`,`16px`,`border-radius`,`12px`,`background`,`#f7f5fc`,3,`queryParams`],[`routerLink`,`/admin/categorias-padrao`,1,`link`],[1,`discreto`,`sub-cartao`],[1,`categorias-uso`],[3,`categoria`,`tamanho`],[1,`cat-info`],[1,`cat-linha`],[1,`cat-nome`],[1,`cat-trilha`],[1,`cat-barra`],[1,`cat-sub`],[1,`auditoria`]],template:function(e,o){if(e&1){let s=HS();li(0,Mt,1,0,`mat-progress-bar`,3),va(1,`div`,4)(2,`div`,5)(3,`div`,6)(4,`h1`,7),DC(5,`Visão geral do sistema`),Cd(),va(6,`p`,8),DC(7),Cd()()(),va(8,`div`,9)(9,`p`,10),DC(10),Cd(),va(11,`h1`),DC(12,`Visão geral da plataforma`),Cd()(),li(13,Ot,2,1,`p`,11),va(14,`div`,12)(15,`div`,13)(16,`section`,14)(17,`h2`,15),DC(18,`Visão geral`),Cd(),li(19,kt,31,17,`div`,16),Cd(),va(20,`section`,17)(21,`div`,18)(22,`h2`,15),DC(23,`Métricas de Receita (SaaS)`),Cd()(),li(24,Nt,4,0,`div`,19)(25,At,8,1,`div`,20)(26,It,53,30,`div`,21),Cd(),va(27,`section`,22)(28,`h2`,15),DC(29,`Métricas de Usuários`),Cd(),va(30,`div`,23)(31,`section`,24)(32,`div`,25)(33,`h2`),DC(34,`Novos cadastros por mês`),Cd(),va(35,`span`,26),DC(36,`Últimos 6 meses`),Cd()(),va(37,`div`,27)(38,`div`,28)(39,`span`),DC(40),kC(41,`number`),Cd(),va(42,`span`),DC(43),kC(44,`number`),Cd(),va(45,`span`),DC(46,`0`),Cd()(),va(47,`div`,29),kS(48,Dt,4,6,`div`,30,it),Cd(),va(50,`div`,31),kS(51,zt,2,3,`span`,32,it),Cd()(),li(53,Rt,2,2,`span`,33),Cd(),li(54,Tt,32,15,`section`,34),Cd()(),va(55,`section`,35)(56,`div`,36)(57,`h2`,15),DC(58,`Métricas de Transações`),Cd(),va(59,`span`,37),DC(60),Cd()(),li(61,Lt,46,33,`div`,38),Cd(),va(62,`section`,39)(63,`div`,25)(64,`h2`),DC(65,`Usuários`),Cd(),va(66,`div`,40),kS(67,Ft,2,4,`button`,41,H),Cd(),va(69,`a`,42),DC(70,`Ver todos`),Cd()(),li(71,Gt,28,6)(72,Xt,2,0,`p`,43),Cd(),li(73,Yt,19,3,`section`,44),Cd(),va(74,`div`,45)(75,`form`,46),fv(`submit`,function(v){eh(s);let k=JS(79);return v.preventDefault(),th(o.buscar(k.value))}),va(76,`mat-icon`),DC(77,`search`),Cd(),av(78,`input`,47,0),Cd(),li(80,nn,47,20),li(81,on,9,0,`section`,48),Cd()()()}if(e&2){let s,d,v,k,F,B;di(o.carregando()?0:-1),ii(7),Nv(o.subtituloPagina()),ii(3),xd(`Administração · `,o.mes.rotulo()),ii(3),di(o.erro()?13:-1),ii(6),di((s=o.indicadores())?19:-1,s),ii(5),di(o.carregandoMetricas()?24:o.erroMetricas()?25:(d=o.metricasSaas())?26:-1,d),ii(16),Nv(LC(41,16,o.cadastros().maior)),ii(3),Nv(LC(44,18,o.cadastros().maior/2)),ii(5),FS(o.cadastros().meses),ii(3),FS(o.cadastros().meses),ii(2),di(o.isMesAtual()?53:-1),ii(),di((v=o.donutData())?54:-1,v),ii(6),xd(`Somados de todos os clientes em `,o.mes.nome().toLowerCase()),ii(),di((k=o.indicadores())?61:-1,k),ii(6),FS(o.abas),ii(4),di(o.usuarios().length?71:72),ii(2),di((F=o.painel())?73:-1,F),ii(7),di((B=o.painel())?80:-1,B),ii(),di(o.auditoria().length?81:-1)}},dependencies:[Nt$1,z,eW,JG,Z,L,J,Z$1,at,ae,Yt$1,mt,h$1,KT,YT],styles:[`[_nghost-%COMP%]{display:block}.conteudo-celular[_ngcontent-%COMP%]{width:100%;box-sizing:border-box;overflow-x:hidden}.painel[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,380px);gap:24px;width:100%;max-width:100%;box-sizing:border-box;align-items:start}.col-principal[_ngcontent-%COMP%], .col-lateral[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:24px;min-width:0;width:100%;box-sizing:border-box}.linha-topo[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(260px,.75fr) minmax(0,1fr);gap:24px}.indicadores[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.titulo-secao[_ngcontent-%COMP%]{margin:4px 0 -8px;font-size:18px;font-weight:500;color:var(--%NS%fc-roxo)}.cartao[_ngcontent-%COMP%]{background:var(--%NS%fc-surface);border-radius:20px;box-shadow:var(--%NS%fc-shadow);padding:24px 28px;min-width:0}.cartao-cabeca[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-bottom:16px}.cartao-cabeca[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:18px;font-weight:500;color:var(--%NS%fc-roxo)}.cartao-cabeca[_ngcontent-%COMP%]   .link[_ngcontent-%COMP%], .link-roxo[_ngcontent-%COMP%]{color:var(--%NS%fc-roxo);font-size:14px;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;background:none;border:none;font-family:inherit;cursor:pointer;padding:0}.cartao-cabeca[_ngcontent-%COMP%]   .discreto[_ngcontent-%COMP%]{font-size:14px;color:var(--%NS%fc-muted)}.rodape-cartao[_ngcontent-%COMP%]{margin:16px 0 0;text-align:center;font-size:13px;color:var(--%NS%fc-muted)}.carregando[_ngcontent-%COMP%]{margin:-20px 0 16px}.vazio.erro[_ngcontent-%COMP%]{color:var(--%NS%fc-danger)}.vazio[_ngcontent-%COMP%]{padding:20px 0 8px;text-align:center;color:var(--%NS%fc-muted);font-size:14px}.barras[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}.barras[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(90px,160px) minmax(0,1fr) 52px;align-items:center;gap:16px;font-size:15px}.barras[_ngcontent-%COMP%]   .nome[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.barras[_ngcontent-%COMP%]   .trilha[_ngcontent-%COMP%]{display:block;height:14px}.barras[_ngcontent-%COMP%]   .barra[_ngcontent-%COMP%]{display:block;height:100%;min-width:6px;border-radius:4px;background:var(--%NS%cor)}.barras[_ngcontent-%COMP%]   .pct[_ngcontent-%COMP%]{text-align:right;font-size:13px;color:var(--%NS%fc-muted);font-variant-numeric:tabular-nums}.agenda[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.agenda[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid var(--%NS%fc-border)}.agenda[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:first-child{padding-top:4px}.dia[_ngcontent-%COMP%]{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:#efeafb;color:var(--%NS%fc-roxo);font-weight:500}.dia.urgente[_ngcontent-%COMP%]{background:var(--%NS%fc-danger-soft);color:#d0343f}.info[_ngcontent-%COMP%]{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-weight:400;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:13px;color:var(--%NS%fc-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.valor-despesa[_ngcontent-%COMP%], .valor-receita[_ngcontent-%COMP%]{font-size:16px;white-space:nowrap;font-variant-numeric:tabular-nums}.valor-despesa[_ngcontent-%COMP%]{color:#d0343f}.valor-receita[_ngcontent-%COMP%]{color:#15803d}.legenda[_ngcontent-%COMP%]{display:flex;gap:18px;font-size:14px;color:var(--%NS%fc-muted)}.legenda[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:6px}.bolinha[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;display:inline-block;flex-shrink:0}.grafico[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:200px auto;column-gap:12px}.eixo-y[_ngcontent-%COMP%]{display:flex;flex-direction:column;justify-content:space-between;font-size:12px;color:var(--%NS%fc-muted);text-align:right;margin:-6px 0}.area[_ngcontent-%COMP%]{position:relative;display:flex;align-items:flex-end;justify-content:space-around;border-bottom:1px solid var(--%NS%fc-border);background:linear-gradient(var(--%NS%fc-border) 1px,transparent 1px) 0 0 / 100% 50%}.mes-col[_ngcontent-%COMP%]{display:flex;align-items:flex-end;gap:4px;height:100%}.mes-col[_ngcontent-%COMP%]   .col[_ngcontent-%COMP%]{width:16px;min-height:2px;border-radius:4px 4px 0 0;background:var(--%NS%cor)}.rotulos-x[_ngcontent-%COMP%]{grid-column:2;display:flex;justify-content:space-around;padding-top:8px;font-size:13px;color:var(--%NS%fc-muted)}.rotulos-x[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{width:36px;text-align:center}.rosca[_ngcontent-%COMP%]{width:180px;height:180px;margin:8px auto 24px;border-radius:50%;display:grid;place-items:center}.rosca-centro[_ngcontent-%COMP%]{width:126px;height:126px;border-radius:50%;background:var(--%NS%fc-surface);display:flex;flex-direction:column;align-items:center;justify-content:center}.rosca-centro[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:22px;font-weight:500;color:var(--%NS%fc-roxo)}.rosca-centro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:13px;color:var(--%NS%fc-muted)}.legenda-lista[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.legenda-lista[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--%NS%fc-border);font-size:15px}.legenda-lista[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child{border-bottom:none}.legenda-lista[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-left:auto;font-weight:400;font-variant-numeric:tabular-nums}.tabela-rolagem[_ngcontent-%COMP%]{overflow-x:auto;margin:0 -4px}.tabela[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;font-size:15px}.tabela[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding:10px 16px;text-align:left;font-weight:400;font-size:14px;color:var(--%NS%fc-muted);border-bottom:1px solid var(--%NS%fc-border);white-space:nowrap}.tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:16px;border-bottom:1px solid var(--%NS%fc-border);vertical-align:middle}.tabela[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.tabela[_ngcontent-%COMP%]   .sub[_ngcontent-%COMP%]{display:block;font-size:13px;color:var(--%NS%fc-muted)}.tabela[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-bottom:none;font-weight:500}.sigla[_ngcontent-%COMP%]{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:#efeafb;color:var(--%NS%fc-roxo);font-size:13px;font-weight:500}.pessoa[_ngcontent-%COMP%]{display:flex;align-items:center;gap:14px;min-width:0}.abas[_ngcontent-%COMP%]{display:flex;gap:4px}.abas[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{height:36px;padding:0 16px;border:none;border-radius:18px;background:none;color:var(--%NS%fc-muted);font:inherit;font-size:14px;cursor:pointer}.abas[_ngcontent-%COMP%]   button.ativa[_ngcontent-%COMP%]{background:var(--%NS%fc-roxo);color:#fff}.abas.claras[_ngcontent-%COMP%]   button.ativa[_ngcontent-%COMP%]{background:#efeafb;color:var(--%NS%fc-roxo)}.status[_ngcontent-%COMP%]{font-size:14px;white-space:nowrap}.status.ok[_ngcontent-%COMP%]{color:#15803d}.status.aviso[_ngcontent-%COMP%]{color:#a16207}.status.off[_ngcontent-%COMP%]{color:var(--%NS%fc-muted)}.etiqueta[_ngcontent-%COMP%]{display:inline-block;margin:2px 4px 2px 0;padding:3px 10px;border-radius:12px;background:#efeafb;color:var(--%NS%fc-roxo);font-size:13px;white-space:nowrap}.em-breve-corpo[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;padding:18px;border:1.5px dashed #d9d3e8;border-radius:14px;color:var(--%NS%fc-muted);font-size:14px;line-height:1.5}.em-breve-corpo[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{flex-shrink:0;font-size:30px;width:30px;height:30px;color:#b9a8e6}.selo[_ngcontent-%COMP%]{padding:2px 10px;border-radius:10px;background:#fff6d6;color:#8a6100;font-size:12px;white-space:nowrap}.acao-icone[_ngcontent-%COMP%]{width:36px;height:36px;border:none;border-radius:50%;background:none;color:var(--%NS%fc-muted);display:inline-grid;place-items:center;cursor:pointer;text-decoration:none}.acao-icone[_ngcontent-%COMP%]:hover{background:#f1eef8;color:var(--%NS%fc-roxo)}.acao-icone[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:20px;width:20px;height:20px}.cabeca-celular[_ngcontent-%COMP%]{margin:-20px -16px -56px;padding:8px 16px 76px;background:var(--%NS%fc-roxo);color:#fff}.cabeca-celular[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:26px;font-weight:500}.cabeca-celular[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0 0;font-size:14px;color:#ffffffbf}.chip-contexto[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px 0 6px;border-radius:22px;background:#ffffff1f;font-size:16px}.chip-contexto[_ngcontent-%COMP%]   .bola[_ngcontent-%COMP%]{width:34px;height:34px;border-radius:50%;background:var(--%NS%fc-amarelo);color:var(--%NS%fc-roxo-escuro);display:grid;place-items:center}.chip-contexto[_ngcontent-%COMP%]   .bola[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px}@media(max-width:1280px){.painel[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}.indicadores[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:760px){.painel[_ngcontent-%COMP%], .col-principal[_ngcontent-%COMP%], .col-lateral[_ngcontent-%COMP%], .linha-topo[_ngcontent-%COMP%]{display:contents}.conteudo-celular[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px}.cartao[_ngcontent-%COMP%]{padding:20px;border-radius:18px}.cartao-cabeca[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:17px}.indicadores[_ngcontent-%COMP%]{gap:12px}.barras[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{grid-template-columns:100px minmax(0,1fr) 46px;gap:10px}.tabela[_ngcontent-%COMP%]{font-size:14px}.tabela[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:12px 8px}}`,`.painel[_ngcontent-%COMP%]{min-height:calc(100vh - 120px);align-items:stretch}.col-lateral[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:24px;min-width:0;height:100%}.cabecalho-pagina[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:28px}.titulos-cabecalho[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.titulo-pagina[_ngcontent-%COMP%]{margin:0;font-size:26px;font-weight:700;letter-spacing:-.4px;color:#3b1478}.subtitulo-pagina[_ngcontent-%COMP%]{margin:0;font-size:13px;color:#6e6882}.titulo-secao[_ngcontent-%COMP%]{margin:0 0 16px!important;font-size:16px;font-weight:600;color:#3b1478}.header-com-badge[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;margin-bottom:16px}.header-com-badge[_ngcontent-%COMP%]   .titulo-secao[_ngcontent-%COMP%]{margin-bottom:0!important}.selo-demo-secao[_ngcontent-%COMP%]{font-size:10px;font-weight:700;letter-spacing:.4px;padding:3px 8px;border-radius:999px;background:#fff4cc;color:#5c4300;text-transform:uppercase}.header-transacoes[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px;margin-bottom:16px}.header-transacoes[_ngcontent-%COMP%]   .titulo-secao[_ngcontent-%COMP%]{margin-bottom:0!important}.subtitulo-secao[_ngcontent-%COMP%]{font-size:12px;color:#6e6882}.secao-visao-geral[_ngcontent-%COMP%], .secao-saas[_ngcontent-%COMP%], .secao-usuarios[_ngcontent-%COMP%], .secao-transacoes[_ngcontent-%COMP%]{margin-bottom:28px}.grid-visao-geral[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.card-hero[_ngcontent-%COMP%]{border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:6px;box-sizing:border-box}.card-hero-topo[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;margin-bottom:8px}.card-hero-icone[_ngcontent-%COMP%]{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}.card-hero-icone[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px}.card-hero-rotulo[_ngcontent-%COMP%]{font-size:13px;font-weight:600}.card-hero-valor[_ngcontent-%COMP%]{font-size:32px;font-weight:700;letter-spacing:-.6px;line-height:1.1;font-variant-numeric:tabular-nums}.card-hero-sub[_ngcontent-%COMP%]{font-size:12px;line-height:1.35}.card-hero-variacao[_ngcontent-%COMP%]{font-size:12px;font-weight:600;margin-top:2px}.card-hero.destaque[_ngcontent-%COMP%]{background:#3b1478;color:#fff}.card-hero.destaque[_ngcontent-%COMP%]   .card-hero-icone[_ngcontent-%COMP%]{background:#f6c21c;color:#3b1478}.card-hero.branco[_ngcontent-%COMP%]{background:#fff;color:#26213a;box-shadow:0 1px 2px #1f16380d,0 2px 10px #1f16380a}.card-hero.branco[_ngcontent-%COMP%]   .card-hero-icone.roxo[_ngcontent-%COMP%]{background:#4a1c9a;color:#fff}.card-hero.branco[_ngcontent-%COMP%]   .card-hero-icone.cinza[_ngcontent-%COMP%]{background:#11804f;color:#fff}.secao-visao-geral[_ngcontent-%COMP%]   .titulo-secao[_ngcontent-%COMP%]{margin-bottom:24px!important}.card-hero.branco[_ngcontent-%COMP%]   .card-hero-rotulo[_ngcontent-%COMP%]{color:#6e6882}.card-hero.branco[_ngcontent-%COMP%]   .card-hero-valor[_ngcontent-%COMP%]{color:#26213a}.card-hero.branco[_ngcontent-%COMP%]   .card-hero-sub[_ngcontent-%COMP%]{color:#6e6882}.card-hero.branco[_ngcontent-%COMP%]   .card-hero-variacao[_ngcontent-%COMP%]{color:#0e6b42}.grid-saas[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.card-metrica-branca[_ngcontent-%COMP%]{background:#fff;border-radius:16px;box-shadow:0 1px 2px #1f16380d,0 2px 10px #1f16380a;padding:20px;display:flex;flex-direction:column;gap:6px;box-sizing:border-box}.card-metrica-topo[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;margin-bottom:6px}.icone-avatar[_ngcontent-%COMP%]{width:34px!important;height:34px!important;border-radius:50%!important;display:flex!important;align-items:center!important;justify-content:center!important;color:#fff!important;flex:none}.icone-avatar.mrr[_ngcontent-%COMP%]{background:#11804f}.icone-avatar.conversao[_ngcontent-%COMP%]{background:#4a1c9a}.icone-avatar.churn[_ngcontent-%COMP%]{background:#cf3445}.icone-avatar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px}.card-metrica-sub[_ngcontent-%COMP%]{font-size:12px;color:#6e6882}.card-metrica-valor[_ngcontent-%COMP%]{font-size:26px;font-weight:700;letter-spacing:-.4px;color:#26213a;font-variant-numeric:tabular-nums;line-height:1.2}.card-mrr-footer[_ngcontent-%COMP%]{display:flex;gap:18px;margin-top:6px;padding-top:10px;border-top:1px solid #F3F2F7;font-size:12px;color:#6e6882}.card-mrr-footer[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:14px;font-weight:600;color:#26213a;margin-top:2px}.texto-sucesso[_ngcontent-%COMP%]{color:#0e6b42!important}.barra-conversao-trilha[_ngcontent-%COMP%]{display:flex;height:8px;border-radius:999px;overflow:hidden;margin-top:6px;background:#e4e1ec}.barra-conversao-fill[_ngcontent-%COMP%]{background:#3b1478;border-radius:999px;transition:width .3s ease}.card-metrica-detalhe[_ngcontent-%COMP%]{font-size:12px;color:#6e6882;margin-top:4px}.card-metrica-variacao[_ngcontent-%COMP%]{font-size:12px;font-weight:500;margin-top:2px}.loading-saas[_ngcontent-%COMP%]{display:flex;align-items:center;gap:14px;padding:24px;font-size:14px;color:#6e6882}.erro-saas[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;padding:20px;background:#fdecee;border-radius:14px;font-size:14px;color:#cf3445}.erro-saas[_ngcontent-%COMP%]   .msg-container[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.btn-tentar-novamente[_ngcontent-%COMP%]{align-self:flex-start;padding:6px 16px;border:1px solid #CF3445;border-radius:8px;background:none;color:#cf3445;font:inherit;font-size:13px;cursor:pointer}.btn-tentar-novamente[_ngcontent-%COMP%]:hover{background:#cf3445;color:#fff}.grid-usuarios-metricas[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.mes-col[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px}.mes-col[_ngcontent-%COMP%]   .col.larga[_ngcontent-%COMP%]{width:26px;border-radius:5px 5px 0 0}.valor-col[_ngcontent-%COMP%]{font-size:10px;color:#6e6882;font-variant-numeric:tabular-nums}.rotulos-x[_ngcontent-%COMP%]   span.atual[_ngcontent-%COMP%]{color:#3b1478;font-weight:600}.legenda-parcial[_ngcontent-%COMP%]{display:block;font-size:11px;color:#6e6882;margin-top:8px}.grafico-donut-container[_ngcontent-%COMP%]{flex:1;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:28px;padding:8px 0}.donut-legenda[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px;min-width:160px}.donut-legenda-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px}.donut-legenda-cor[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:3px;flex:none}.donut-legenda-info[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px}.donut-legenda-titulo[_ngcontent-%COMP%]{font-size:13px;font-weight:600;color:#26213a}.donut-legenda-sub[_ngcontent-%COMP%]{font-size:12px;color:#6e6882}.grid-transacoes[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.card-transacao[_ngcontent-%COMP%]{background:#fff;border-radius:16px;box-shadow:0 1px 2px #1f16380d,0 2px 10px #1f16380a;padding:20px;display:flex;gap:14px;align-items:flex-start;box-sizing:border-box}.card-transacao-icone[_ngcontent-%COMP%]{flex:none;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff}.card-transacao-icone.custos[_ngcontent-%COMP%]{background:#cf3445}.card-transacao-icone.receitas[_ngcontent-%COMP%]{background:#11804f}.card-transacao-icone.total[_ngcontent-%COMP%]{background:#6e6882}.card-transacao-icone[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px}.card-transacao-conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.card-transacao-rotulo[_ngcontent-%COMP%]{font-size:12px;color:#6e6882}.card-transacao-valor[_ngcontent-%COMP%]{font-size:22px;font-weight:700;letter-spacing:-.4px;font-variant-numeric:tabular-nums;line-height:1.2}.card-transacao-valor.custos[_ngcontent-%COMP%]{color:#b8293a}.card-transacao-valor.receitas[_ngcontent-%COMP%]{color:#0e6b42}.card-transacao-valor.total[_ngcontent-%COMP%]{color:#26213a}.card-transacao-detalhe[_ngcontent-%COMP%]{font-size:12px;color:#6e6882}.badge-plano-tab[_ngcontent-%COMP%]{display:inline-block;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px;text-align:center;line-height:1.2}.badge-plano-tab.pro[_ngcontent-%COMP%]{background:#3b1478;color:#f6c21c}.badge-plano-tab.free[_ngcontent-%COMP%]{background:#f1ecfb;color:#3b1478}.badge-plano-tab.admin[_ngcontent-%COMP%]{background:#fff4cc;color:#5c4300}.cinza[_ngcontent-%COMP%]{color:var(--%NS%fc-muted)}.sigla.cinza[_ngcontent-%COMP%]{background:#f1f0f5;color:var(--%NS%fc-text)}.sigla.grande[_ngcontent-%COMP%]{width:46px;height:46px}.quem[_ngcontent-%COMP%]{min-width:0}.perfil[_ngcontent-%COMP%]{white-space:nowrap;font-size:13px}.perfil[_ngcontent-%COMP%]   .bolinha[_ngcontent-%COMP%]{margin-right:8px}.toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;white-space:nowrap}.link-linha[_ngcontent-%COMP%]{color:inherit;text-decoration:none}a.link-linha[_ngcontent-%COMP%]:hover{color:#3b1478}.agenda[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .bolinha[_ngcontent-%COMP%]{width:8px;height:8px}.busca-admin[_ngcontent-%COMP%]{display:flex;align-items:center;gap:14px;padding:0 24px;height:64px}.busca-admin[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#3b1478}.busca-admin[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1;min-width:0;border:none;outline:none;background:none;font:inherit;font-size:15px}.auditoria[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.auditoria[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--%NS%fc-border)}.auditoria[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:first-child{padding-top:0}.auditoria[_ngcontent-%COMP%]   .bolinha[_ngcontent-%COMP%]{width:8px;height:8px;margin-top:7px}.auditoria[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font-size:14px;line-height:1.45;word-break:break-word}.auditoria[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-weight:600}.auditoria[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:12px;color:var(--%NS%fc-muted)}.discreto[_ngcontent-%COMP%]{font-size:13px;color:#6e6882}.sub-cartao[_ngcontent-%COMP%]{margin:-8px 0 16px;font-size:13px;color:#6e6882}.nota[_ngcontent-%COMP%]{margin:16px 0 0;font-size:12px;line-height:1.5;color:#6e6882}.legenda-modulos[_ngcontent-%COMP%]{margin:-6px 0 14px}.seguranca[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:10px}.seg-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;padding:14px;border-radius:14px;background:#f7f5fc;color:var(--%NS%fc-text);text-decoration:none;transition:background .15s ease;box-sizing:border-box}.seg-item[_ngcontent-%COMP%]:hover{background:#efeafb}.seg-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#3b1478;font-size:20px;width:20px;height:20px;margin-bottom:4px}.seg-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:22px;font-weight:700;line-height:1.1;color:#26213a;font-variant-numeric:tabular-nums}.seg-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:12px;color:#6e6882;line-height:1.35}.seg-item.largo[_ngcontent-%COMP%]{grid-column:1 / -1}.seg-item.alerta[_ngcontent-%COMP%]{background:#fdecee}.seg-item.alerta[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .seg-item.alerta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#cf3445}.categorias-uso[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}.categorias-uso[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.cat-info[_ngcontent-%COMP%]{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.cat-linha[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:8px;font-size:14px}.cat-nome[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;font-weight:500;color:#26213a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cat-linha[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-weight:600;color:#26213a;font-variant-numeric:tabular-nums;flex:none}.cat-trilha[_ngcontent-%COMP%]{display:block;height:6px;border-radius:3px;background:#f1eef8;overflow:hidden}.cat-barra[_ngcontent-%COMP%]{display:block;height:100%;border-radius:3px;min-width:4px;transition:width .3s ease}.cat-sub[_ngcontent-%COMP%]{font-size:12px;color:#6e6882}@media(max-width:900px){.grid-visao-geral[_ngcontent-%COMP%], .grid-saas[_ngcontent-%COMP%], .grid-usuarios-metricas[_ngcontent-%COMP%], .grid-transacoes[_ngcontent-%COMP%]{grid-template-columns:1fr}}@media(max-width:760px){.cabeca-celular[_ngcontent-%COMP%]{order:0}.c-indicadores[_ngcontent-%COMP%]{order:1}.c-busca[_ngcontent-%COMP%]{order:2}.c-base[_ngcontent-%COMP%]{order:3}.c-seguranca[_ngcontent-%COMP%]{order:4}.c-saas[_ngcontent-%COMP%]{order:5}.c-usuarios[_ngcontent-%COMP%]{order:6}.c-cadastros[_ngcontent-%COMP%]{order:7}.c-assinantes[_ngcontent-%COMP%]{order:8}.c-indicadores-transacoes[_ngcontent-%COMP%]{order:9}.c-categorias[_ngcontent-%COMP%]{order:10}.c-modulos[_ngcontent-%COMP%]{order:11}.c-auditoria[_ngcontent-%COMP%]{order:12}.vazio.erro[_ngcontent-%COMP%]{order:1}.busca-admin[_ngcontent-%COMP%]{height:56px;padding:0 16px}.mes-col[_ngcontent-%COMP%]   .col.larga[_ngcontent-%COMP%]{width:20px}.grafico-donut-container[_ngcontent-%COMP%]{flex-direction:column;gap:16px}}`]})};function ie(r){return r>=1e6?`R$ ${(r/1e6).toLocaleString(`pt-BR`,{maximumFractionDigits:2})} mi`:r>=1e4?`R$ ${(r/1e3).toLocaleString(`pt-BR`,{maximumFractionDigits:1})} mil`:r.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}export{st as AdminPainel};