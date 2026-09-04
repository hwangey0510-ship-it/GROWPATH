/* global React */
/*
 * tweaks-panel.jsx
 * Exposes window.useTweaks, window.TweaksPanel, window.TweakSection,
 * window.TweakColor, window.TweakRadio, window.TweakToggle, window.TweakSlider
 *
 * Handles host postMessage protocol:
 *   - listens for {type:'__activate_edit_mode'} / '__deactivate_edit_mode'
 *   - posts {type:'__edit_mode_available'} after mount
 *   - posts {type:'__edit_mode_set_keys', edits} on value change
 *   - posts {type:'__edit_mode_dismissed'} on close
 */
(function () {
  const { useState, useEffect, useCallback, useRef } = React;

  // ---- useTweaks ----------------------------------------------------------
  function useTweaks(defaults) {
    const [values, setValues] = useState(defaults);
    const setTweak = useCallback((keyOrObj, val) => {
      setValues(prev => {
        const next = typeof keyOrObj === 'object'
          ? { ...prev, ...keyOrObj }
          : { ...prev, [keyOrObj]: val };
        const edits = typeof keyOrObj === 'object' ? keyOrObj : { [keyOrObj]: val };
        try {
          window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*');
        } catch (e) {}
        return next;
      });
    }, []);
    return [values, setTweak];
  }

  // ---- TweaksPanel (host protocol + drag + close) -------------------------
  function TweaksPanel({ children, title = 'Tweaks' }) {
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState({ x: null, y: null });
    const dragRef = useRef({ active: false, ox: 0, oy: 0 });

    // listener first, then announce
    useEffect(() => {
      function onMsg(e) {
        const d = e.data || {};
        if (d.type === '__activate_edit_mode') setOpen(true);
        if (d.type === '__deactivate_edit_mode') setOpen(false);
      }
      window.addEventListener('message', onMsg);
      try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (e) {}
      return () => window.removeEventListener('message', onMsg);
    }, []);

    const close = () => {
      setOpen(false);
      try { window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); } catch (e) {}
    };

    // drag
    const onDown = (e) => {
      const t = e.touches ? e.touches[0] : e;
      const panel = e.currentTarget.parentElement.getBoundingClientRect();
      dragRef.current = { active: true, ox: t.clientX - panel.left, oy: t.clientY - panel.top };
    };
    useEffect(() => {
      const onMove = (e) => {
        if (!dragRef.current.active) return;
        const t = e.touches ? e.touches[0] : e;
        setPos({ x: t.clientX - dragRef.current.ox, y: t.clientY - dragRef.current.oy });
      };
      const onUp = () => { dragRef.current.active = false; };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchmove', onMove);
      window.addEventListener('touchend', onUp);
      return () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('touchend', onUp);
      };
    }, []);

    if (!open) return null;
    const style = pos.x == null
      ? { right: 20, bottom: 20 }
      : { left: pos.x, top: pos.y };

    return (
      <div className="tp" style={style}>
        <div className="tp__head" onMouseDown={onDown} onTouchStart={onDown}>
          <div className="tp__title">{title}</div>
          <button className="tp__close" onClick={close} aria-label="Close">×</button>
        </div>
        <div className="tp__body">{children}</div>
        <style>{`
          .tp { position: fixed; width: 300px; max-height: 86vh; overflow: auto;
            background: #fff; color: #111; border-radius: 14px;
            box-shadow: 0 22px 60px -16px rgba(0,0,0,.32), 0 0 0 1px rgba(0,0,0,.06);
            font-family: 'Noto Sans KR', system-ui, -apple-system, sans-serif;
            font-size: 13px; z-index: 9999; }
          .tp__head { display:flex; align-items:center; justify-content:space-between;
            padding: 12px 14px; border-bottom: 1px solid #eee; cursor: move; user-select:none;
            background: #fafafa; border-radius: 14px 14px 0 0; }
          .tp__title { font-weight: 700; font-size: 13px; letter-spacing: 0.04em; }
          .tp__close { font-size: 20px; line-height: 1; padding: 0 6px; color: #777; }
          .tp__close:hover { color: #111; }
          .tp__body { padding: 8px 14px 16px; }
          .tp-section { padding: 12px 0; border-bottom: 1px dashed #eee; }
          .tp-section:last-child { border-bottom: none; }
          .tp-section__title { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
            color: #999; margin-bottom: 10px; font-weight: 600; }
          .tp-row { display:flex; align-items:center; justify-content:space-between; margin: 8px 0; gap: 12px; }
          .tp-row__label { font-size: 12.5px; color: #333; flex: 1; }
          .tp-row__val { font-size: 11.5px; color: #999; font-variant-numeric: tabular-nums; }
          .tp-color { display:flex; gap:6px; flex-wrap:wrap; }
          .tp-color__sw { width: 38px; height: 38px; border-radius: 9px; cursor: pointer;
            border: 2px solid transparent; transition: transform .12s ease; position: relative; overflow: hidden; }
          .tp-color__sw:hover { transform: scale(1.05); }
          .tp-color__sw--on { border-color: #111; }
          .tp-color__sw-label { position: absolute; bottom: 2px; left: 0; right: 0;
            text-align: center; font-size: 8px; color: rgba(255,255,255,.9); font-weight: 700; text-shadow: 0 1px 2px rgba(0,0,0,.4); }
          .tp-radio { display:flex; gap: 4px; background: #f4f4f4; border-radius: 8px; padding: 3px; }
          .tp-radio__b { flex: 1; padding: 7px 8px; font-size: 12px; border-radius: 6px;
            color: #555; transition: all .15s ease; }
          .tp-radio__b--on { background: #fff; color: #111; font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
          .tp-toggle { width: 36px; height: 20px; border-radius: 999px; background: #ddd; position: relative; transition: background .15s ease; flex-shrink: 0; }
          .tp-toggle--on { background: #111; }
          .tp-toggle__dot { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .15s ease; }
          .tp-toggle--on .tp-toggle__dot { transform: translateX(16px); }
          .tp-slider { width: 100%; }
        `}</style>
      </div>
    );
  }

  // ---- TweakSection -------------------------------------------------------
  function TweakSection({ title, children }) {
    return (
      <div className="tp-section">
        {title && <div className="tp-section__title">{title}</div>}
        {children}
      </div>
    );
  }

  // ---- TweakColor (curated palette swatches; option = {key,label,colors}) -
  function TweakColor({ label, value, options, onChange }) {
    return (
      <div>
        {label && <div className="tp-row__label" style={{ marginBottom: 8 }}>{label}</div>}
        <div className="tp-color">
          {options.map(opt => {
            const isOn = opt.key === value;
            const [a, b, c] = opt.colors;
            return (
              <button
                key={opt.key}
                className={"tp-color__sw" + (isOn ? " tp-color__sw--on" : "")}
                title={opt.label}
                onClick={() => onChange(opt.key)}
                style={{
                  background: `linear-gradient(135deg, ${a} 0% 40%, ${b} 40% 75%, ${c} 75% 100%)`
                }}
              >
                <span className="tp-color__sw-label">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ---- TweakRadio (segmented control) ------------------------------------
  function TweakRadio({ label, value, options, onChange }) {
    return (
      <div>
        {label && <div className="tp-row__label" style={{ marginBottom: 8 }}>{label}</div>}
        <div className="tp-radio">
          {options.map(opt => (
            <button
              key={opt.value}
              className={"tp-radio__b" + (opt.value === value ? " tp-radio__b--on" : "")}
              onClick={() => onChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ---- TweakToggle --------------------------------------------------------
  function TweakToggle({ label, value, onChange }) {
    return (
      <div className="tp-row">
        <span className="tp-row__label">{label}</span>
        <button
          className={"tp-toggle" + (value ? " tp-toggle--on" : "")}
          onClick={() => onChange(!value)}
          aria-pressed={value}
        >
          <span className="tp-toggle__dot"></span>
        </button>
      </div>
    );
  }

  // ---- TweakSlider --------------------------------------------------------
  function TweakSlider({ label, value, min = 0, max = 100, step = 1, onChange, format }) {
    return (
      <div>
        <div className="tp-row">
          <span className="tp-row__label">{label}</span>
          <span className="tp-row__val">{format ? format(value) : value}</span>
        </div>
        <input
          type="range"
          className="tp-slider"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
        />
      </div>
    );
  }

  // expose
  Object.assign(window, {
    useTweaks,
    TweaksPanel,
    TweakSection,
    TweakColor,
    TweakRadio,
    TweakToggle,
    TweakSlider,
  });
})();
