// SVG Layer Extraction, Reordering, and Transformation Utilities for Iconderry

import { normalizeColor } from './colorUtils.js';

const visualTagNames = ['path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'line', 'text'];

/**
 * Tags all visual shape elements in an SVG DOM element with data-layer-id.
 */
function extractClassTransforms(svgEl) {
  const map = {};
  if (!svgEl) return map;
  const styleTags = svgEl.querySelectorAll('style');
  styleTags.forEach(st => {
    const text = st.textContent || '';
    const ruleRegex = /\.([a-zA-Z0-9_-]+)\s*\{([^}]*)\}/g;
    let rm;
    while ((rm = ruleRegex.exec(text)) !== null) {
      const cls = rm[1];
      const decls = rm[2];
      const tm = decls.match(/transform\s*:\s*([^;]+);?/i);
      if (tm && !tm[1].includes('var(')) {
        map[cls] = tm[1].trim();
      }
    }
  });
  return map;
}

function extractClassColors(svgEl) {
  const map = {};
  if (!svgEl) return map;
  const styleTags = svgEl.querySelectorAll('style');
  styleTags.forEach(st => {
    const text = st.textContent || '';
    const ruleRegex = /\.([a-zA-Z0-9_-]+)\s*\{([^}]*)\}/g;
    let rm;
    while ((rm = ruleRegex.exec(text)) !== null) {
      const cls = rm[1];
      const decls = rm[2];
      const colMatch = decls.match(/(?:background(?:-color)?|border(?:-top|-left|-right|-bottom)?(?:-color)?|color)\s*:\s*([^;]+);?/i);
      if (colMatch) {
        map[cls] = colMatch[1].trim();
      }
    }
  });
  return map;
}

export function isSystemWrapper(el) {
  if (!el) return true;
  if (el.hasAttribute('data-css-wrapper')) return true;
  if (el.getAttribute('xmlns') === 'http://www.w3.org/1999/xhtml') return true;
  if (el.classList?.contains('css_preview_root') || el.classList?.contains('css_preview_scaler') || el.classList?.contains('css_preview_outer')) return true;
  if (el.parentElement?.tagName?.toLowerCase() === 'foreignobject') return true;
  const scaler = el.closest('foreignObject')?.querySelector('.css_preview_scaler');
  if (scaler && (el === scaler || !scaler.contains(el))) {
    return true;
  }
  return false;
}

/**
 * Calculates cumulative CSS transform matrix of parent elements inside foreignObject
 * Used to unproject screen deltas so dragged sub-elements move in 1:1 lockstep with the mouse and selection box
 */
export function getParentTransformMatrix(node) {
  let matrix = new DOMMatrix();
  if (!node || typeof window === 'undefined') return matrix;
  let current = node.parentElement;
  while (current && !current.classList?.contains('css_preview_scaler') && current.tagName?.toLowerCase() !== 'foreignobject' && current.tagName?.toLowerCase() !== 'svg') {
    const style = window.getComputedStyle(current);
    const tr = style.transform;
    if (tr && tr !== 'none') {
      try {
        const m = new DOMMatrix(tr);
        matrix = m.multiply(matrix);
      } catch (_) {}
    }
    current = current.parentElement;
  }
  return matrix;
}

/**
 * Tags all visual shape elements in an SVG DOM element with data-layer-id.
 */
export function tagSvgElements(svgEl) {
  if (!svgEl) return;
  let layerIndex = 0;
  const shapes = svgEl.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, line, text');
  shapes.forEach(el => {
    if (el.closest('defs, clippath, mask, filter, metadata, style, title, desc')) return;
    if (!el.getAttribute('data-layer-id')) {
      el.setAttribute('data-layer-id', `layer_${layerIndex}`);
    }
    if (!el.hasAttribute('data-orig-transform')) {
      const rawTr = (el.getAttribute('transform') || '').trim();
      el.setAttribute('data-orig-transform', rawTr);
    }
    layerIndex++;
  });

  const classTransforms = extractClassTransforms(svgEl);

  // Also tag visual HTML elements inside foreignObject
  const htmlElements = svgEl.querySelectorAll('foreignObject div, foreignObject span, foreignObject section, foreignObject p, foreignObject button, foreignObject a');
  htmlElements.forEach(el => {
    if (isSystemWrapper(el)) return;
    if (!el.getAttribute('data-layer-id')) {
      el.setAttribute('data-layer-id', `layer_${layerIndex}`);
    }
    if (!el.hasAttribute('data-base-transform')) {
      let baseTr = '';
      if (el.className && typeof el.className === 'string') {
        const classes = el.className.split(/\s+/);
        for (const c of classes) {
          if (classTransforms[c]) {
            baseTr = classTransforms[c];
            break;
          }
        }
      }
      if (baseTr) {
        el.setAttribute('data-base-transform', baseTr);
      }
    }
    layerIndex++;
  });
}

/**
 * Extracts all movable visual shape layers from an SVG code string.
 * Tags each element with data-layer-id so it can be uniquely selected and transformed.
 */
export function extractSvgLayers(svgCode) {
  if (!svgCode || typeof svgCode !== 'string') return { layers: [], taggedSvg: svgCode };

  try {
    if (typeof window === 'undefined' || !window.DOMParser) {
      return { layers: [], taggedSvg: svgCode };
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(svgCode, 'image/svg+xml');
    const parserError = doc.querySelector('parsererror');
    if (parserError) {
      console.warn('SVG parse error in extractSvgLayers:', parserError.textContent);
      return { layers: [], taggedSvg: svgCode };
    }
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return { layers: [], taggedSvg: svgCode };

    const layers = [];
    let layerIndex = 0;

    const shapes = svgEl.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, line, text');
    shapes.forEach(el => {
      if (el.closest('defs, clippath, mask, filter, metadata, style, title, desc')) return;
      const tag = el.tagName.toLowerCase();
      let layerId = el.getAttribute('data-layer-id');
      if (!layerId) {
        layerId = `layer_${layerIndex}`;
        el.setAttribute('data-layer-id', layerId);
      }
      const curOrig = (el.getAttribute('data-orig-transform') || '').trim();
      const rawTr = (el.getAttribute('transform') || '').trim();
      if (!curOrig && rawTr) {
        el.setAttribute('data-orig-transform', rawTr);
      } else if (!el.hasAttribute('data-orig-transform')) {
        el.setAttribute('data-orig-transform', rawTr);
      }

      // Determine primary color
      let rawColor = el.getAttribute('fill') || el.getAttribute('stroke') || el.style.fill || el.style.stroke;
      let color = normalizeColor(rawColor) || '#38bdf8';

      // Descriptive layer name
      let name = el.getAttribute('data-layer-name') ||
                 (el.getAttribute('id') ? el.getAttribute('id').replace(/[-_]/g, ' ') : `${tag.charAt(0).toUpperCase() + tag.slice(1)} ${layerIndex + 1}`);

      layers.push({
        id: layerId,
        index: layerIndex,
        tag,
        name,
        color,
        rawColor: rawColor || color
      });

      layerIndex++;
    });

    const classTransforms = extractClassTransforms(svgEl);
    const classColors = extractClassColors(svgEl);

    // Also extract HTML elements inside foreignObject
    const foreignObject = svgEl.querySelector('foreignObject');
    if (foreignObject) {
      const htmlElements = foreignObject.querySelectorAll('div, span, section, p, button, a');
      htmlElements.forEach(el => {
        if (isSystemWrapper(el)) return;
        const tag = el.tagName.toLowerCase();
        let layerId = el.getAttribute('data-layer-id');
        if (!layerId) {
          layerId = `layer_${layerIndex}`;
          el.setAttribute('data-layer-id', layerId);
        }

        if (!el.hasAttribute('data-base-transform')) {
          let baseTr = '';
          if (el.className && typeof el.className === 'string') {
            const classes = el.className.split(/\s+/);
            for (const c of classes) {
              if (classTransforms[c]) {
                baseTr = classTransforms[c];
                break;
              }
            }
          }
          if (baseTr) {
            el.setAttribute('data-base-transform', baseTr);
          }
        }

        // Determine layer name from class or id
        let name = '';
        if (el.className && typeof el.className === 'string') {
          const firstClass = el.className.split(/\s+/).find(c => c && !c.startsWith('css_'));
          if (firstClass) {
            name = firstClass
              .replace(/_part_/gi, ' ')
              .replace(/[-_]+/g, ' ')
              .replace(/\b\w/g, c => c.toUpperCase())
              .trim();
          }
        }
        if (!name) {
          name = el.getAttribute('id') ? el.getAttribute('id').replace(/[-_]/g, ' ') : `Element ${layerIndex + 1}`;
        }

        let rawColor = el.style.backgroundColor || el.style.background || el.style.borderColor || el.style.color;
        if (!rawColor && el.className && typeof el.className === 'string') {
          const classes = el.className.split(/\s+/);
          for (const c of classes) {
            if (classColors[c]) {
              rawColor = classColors[c];
              break;
            }
          }
        }
        if (!rawColor) rawColor = '#38bdf8';
        let color = normalizeColor(rawColor) || '#38bdf8';

        layers.push({
          id: layerId,
          index: layerIndex,
          tag,
          name,
          color,
          rawColor,
          isHtml: true
        });

        layerIndex++;
      });
    }

    const serializer = new XMLSerializer();
    const taggedSvg = serializer.serializeToString(doc);

    return { layers, taggedSvg };
  } catch (err) {
    console.error('Error extracting SVG layers:', err);
    return { layers: [], taggedSvg: svgCode };
  }
}

/**
 * Applies position offsets (translate), rotation, scaling, DOM layer reordering, deletions, duplications, and per-element custom styles/effects to an SVG string.
 * Preserves SVG viewBox, filters, gradients, and styling.
 */
export function applyLayerTransforms(
  svgCode,
  layerTransforms = {},
  layerOrder = [],
  ensureTagged = false,
  layerStyles = {},
  deletedLayerIds = [],
  duplicatedLayers = []
) {
  if (!svgCode || typeof svgCode !== 'string') return svgCode;
  const hasTransforms = layerTransforms && Object.keys(layerTransforms).length > 0;
  const hasOrder = layerOrder && layerOrder.length > 0;
  const hasStyles = layerStyles && Object.keys(layerStyles).length > 0;
  const hasDeletes = deletedLayerIds && deletedLayerIds.length > 0;
  const hasDuplicates = duplicatedLayers && duplicatedLayers.length > 0;

  if (!hasTransforms && !hasOrder && !ensureTagged && !hasStyles && !hasDeletes && !hasDuplicates) {
    return svgCode;
  }

  try {
    if (typeof window === 'undefined' || !window.DOMParser) {
      return svgCode;
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(svgCode, 'image/svg+xml');
    const parserError = doc.querySelector('parsererror');
    if (parserError) {
      console.warn('SVG parse error in applyLayerTransforms:', parserError.textContent);
      return svgCode;
    }
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return svgCode;

    // Expand all SVG filter regions so dragged or scaled elements never get clipped at filter boundaries
    const filterEls = svgEl.querySelectorAll('filter');
    filterEls.forEach(f => {
      f.setAttribute('x', '-400%');
      f.setAttribute('y', '-400%');
      f.setAttribute('width', '900%');
      f.setAttribute('height', '900%');
    });

    // Ensure root SVG and all parent groups have overflow: visible
    svgEl.setAttribute('overflow', 'visible');
    const origSvgStyle = svgEl.getAttribute('style') || '';
    if (!origSvgStyle.includes('overflow')) {
      svgEl.setAttribute('style', `${origSvgStyle ? origSvgStyle + '; ' : ''}overflow: visible !important;`);
    } else {
      svgEl.setAttribute('style', origSvgStyle.replace(/overflow\s*:\s*[^;]+;?/gi, 'overflow: visible !important;'));
    }

    const groupEls = svgEl.querySelectorAll('g');
    groupEls.forEach(g => {
      const gStyle = g.getAttribute('style') || '';
      if (!gStyle.includes('overflow')) {
        g.setAttribute('style', `${gStyle ? gStyle + '; ' : ''}overflow: visible;`);
      }
    });

    // Ensure all visual elements have data-layer-id so transforms, deletes, and styles map accurately
    tagSvgElements(svgEl);

    // 0. Handle duplicated layers (clone original element with new ID)
    if (hasDuplicates) {
      duplicatedLayers.forEach(dup => {
        if (!dup || !dup.id || !dup.sourceId) return;
        const sourceEl = svgEl.querySelector(`[data-layer-id="${dup.sourceId}"]`) ||
                         svgEl.querySelector(`[data-layer-id="${String(dup.sourceId).replace(/^pf_studio_/i, '')}"]`);
        if (sourceEl && !svgEl.querySelector(`[data-layer-id="${dup.id}"]`)) {
          const clone = sourceEl.cloneNode(true);
          clone.setAttribute('data-layer-id', dup.id);
          if (clone.hasAttribute('id')) {
            clone.setAttribute('id', `${clone.getAttribute('id')}_copy`);
          }
          sourceEl.parentNode.insertBefore(clone, sourceEl.nextSibling);
        }
      });
    }

    // 1. Handle deleted layers (remove from SVG DOM)
    if (hasDeletes) {
      deletedLayerIds.forEach(rawId => {
        const cleanId = String(rawId).replace(/^pf_studio_/i, '');
        const numOnly = cleanId.replace(/\D/g, '');
        const el = svgEl.querySelector(`[data-layer-id="${rawId}"]`) ||
                   svgEl.querySelector(`[data-layer-id="${cleanId}"]`) ||
                   (numOnly ? svgEl.querySelector(`[data-layer-id="layer_${numOnly}"]`) : null);
        if (el) {
          el.remove();
        }
      });
    }

    // 2. Reorder DOM nodes according to layerOrder
    // If layerOrder is in default order (not manually reordered by user), preserve original DOM order to avoid breaking groups/layering
    const isDefaultOrder = Boolean(
      layerOrder &&
      layerOrder.length > 0 &&
      layerOrder.every((rawId, idx) => {
        const cleanId = String(rawId).replace(/^pf_studio_/i, '');
        return cleanId === `layer_${idx}`;
      })
    );

    if (hasOrder && !isDefaultOrder) {
      const layersToReorder = layerOrder.map(rawId => {
        const layerId = String(rawId).replace(/^pf_studio_/i, '');
        const numOnly = layerId.replace(/\D/g, '');
        return svgEl.querySelector(`[data-layer-id="${rawId}"]`) ||
               svgEl.querySelector(`[data-layer-id="${layerId}"]`) ||
               (numOnly ? svgEl.querySelector(`[data-layer-id="layer_${numOnly}"]`) : null);
      }).filter(Boolean);

      const hasMultipleParents = layersToReorder.some(el => el.parentNode !== svgEl);

      if (hasMultipleParents) {
        layersToReorder.forEach(el => {
          let currentParent = el.parentNode;
          while (currentParent && currentParent !== svgEl && currentParent.tagName.toLowerCase() === 'g') {
            ['stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill', 'fill-opacity', 'stroke-opacity', 'opacity'].forEach(attr => {
              if (!el.getAttribute(attr) && currentParent.getAttribute(attr)) {
                el.setAttribute(attr, currentParent.getAttribute(attr));
              }
            });
            const parentTransform = currentParent.getAttribute('transform');
            if (parentTransform) {
              const elTransform = el.getAttribute('transform') || '';
              el.setAttribute('transform', `${parentTransform} ${elTransform}`.trim());
            }
            currentParent = currentParent.parentNode;
          }
          if (el.parentNode !== svgEl) {
            svgEl.appendChild(el);
          }
        });
      }

      layersToReorder.forEach(el => {
        if (el && el.parentNode) {
          el.parentNode.appendChild(el);
        }
      });
    }

    // 3. Apply transforms to targeted layer nodes (translate, rotate, scale around center)
    // Ensure SVG root preserves 3D context if any layer has 3D rotation or depth
    const hasAny3DLayer = hasTransforms && Object.values(layerTransforms).some(t => t && ((t.rotateX && t.rotateX !== 0) || (t.rotateY && t.rotateY !== 0) || (t.z && t.z !== 0)));
    if (hasAny3DLayer) {
      const origSvgStyle = svgEl.getAttribute('style') || '';
      if (!origSvgStyle.includes('transform-style')) {
        svgEl.setAttribute('style', `${origSvgStyle ? origSvgStyle + '; ' : ''}transform-style: preserve-3d; perspective: 800px;`);
      }
    }

    // 2. Apply layer transforms (X/Y/Z translation, 3D pitch/yaw, 360 rotation, and scale)
    if (hasTransforms) {
      const processedCleanIds = new Set();
      Object.entries(layerTransforms).forEach(([rawId, transform]) => {
        if (!transform) return;
        const cleanId = String(rawId).replace(/^pf_studio_/i, '');
        if (processedCleanIds.has(cleanId)) return;
        processedCleanIds.add(cleanId);

        const {
          x = 0,
          y = 0,
          z = 0,
          rotate = 0,
          rotateX = 0,
          rotateY = 0,
          scaleX = 1,
          scaleY = 1,
          cx = 0,
          cy = 0
        } = transform;

        if (x === 0 && y === 0 && z === 0 && rotate === 0 && rotateX === 0 && rotateY === 0 && scaleX === 1 && scaleY === 1) return;

        const numOnly = cleanId.replace(/\D/g, '');
        const el = svgEl.querySelector(`[data-layer-id="${rawId}"]`) ||
                   svgEl.querySelector(`[data-layer-id="${cleanId}"]`) ||
                   (numOnly ? svgEl.querySelector(`[data-layer-id="layer_${numOnly}"]`) : null);
        if (!el) return;

        // Ensure this layer and its parent containers are never clipped by clip-path, mask, or overflow:hidden
        if (el.hasAttribute('clip-path')) el.removeAttribute('clip-path');
        if (el.hasAttribute('mask')) el.removeAttribute('mask');

        let ancestor = el.parentElement;
        while (ancestor && ancestor !== svgEl) {
          if (ancestor.hasAttribute('clip-path')) {
            ancestor.removeAttribute('clip-path');
          }
          if (ancestor.hasAttribute('mask')) {
            ancestor.removeAttribute('mask');
          }
          if (ancestor.hasAttribute('overflow')) {
            ancestor.removeAttribute('overflow');
          }
          if (ancestor.style) {
            if (ancestor.style.overflow && ancestor.style.overflow !== 'visible') {
              ancestor.style.overflow = 'visible';
            }
          }
          if (ancestor.classList && ancestor.classList.contains('overflow-hidden')) {
            ancestor.classList.remove('overflow-hidden');
            ancestor.classList.add('overflow-visible');
          }
          ancestor = ancestor.parentElement;
        }

        let origAttr = (el.getAttribute('data-orig-transform') || '').trim();
        const rawTr = (el.getAttribute('transform') || '').trim();
        if (!origAttr && rawTr && !el.hasAttribute('data-orig-transform')) {
          origAttr = rawTr;
          el.setAttribute('data-orig-transform', rawTr);
        }

        // Clean out any existing transform CSS
        const origStyle = el.getAttribute('style') || '';
        let cleanStyle = origStyle
          .replace(/transform-box\s*:\s*[^;]+;?/gi, '')
          .replace(/transform-origin\s*:\s*[^;]+;?/gi, '')
          .replace(/transform\s*:\s*[^;]+;?/gi, '')
          .trim();

        // If part has Z-depth (elevation / recess), apply realistic drop shadow elevation
        if (z !== 0) {
          const shadowY = Math.round(z * 0.22);
          const shadowBlur = Math.max(2, Math.round(Math.abs(z) * 0.35));
          const shadowAlpha = Math.min(0.7, 0.2 + (Math.abs(z) / 300)).toFixed(2);
          const depthDropShadow = `drop-shadow(0px ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha}))`;
          if (cleanStyle.includes('filter:')) {
            cleanStyle = cleanStyle.replace(/filter\s*:\s*([^;]+);?/gi, (match, p1) => `filter: ${p1} ${depthDropShadow};`);
          } else {
            cleanStyle = `${cleanStyle ? cleanStyle + '; ' : ''}filter: ${depthDropShadow};`;
          }
        }

        // Apply hardware-accelerated 3D transforms only when 3D rotation or elevation is active.
        // For pure 2D position/rotation/scaling, SVG transform attribute provides exact viewBox-aligned rendering.
        const has3DLayer = rotateX !== 0 || rotateY !== 0 || z !== 0;
        const cssTransform = has3DLayer
          ? `transform-box: fill-box; transform-origin: center; transform: perspective(800px) translate3d(${x}px, ${y}px, ${z}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(${rotate}deg);`
          : '';

        if (cssTransform) {
          cleanStyle = `${cleanStyle ? cleanStyle + '; ' : ''}${cssTransform}`;
        }
        if (cleanStyle) {
          el.setAttribute('style', cleanStyle);
        }

        const transformParts = [];

        // Center origin calculation: if cx, cy are provided, translate to origin, rotate & scale, then translate back
        const effectiveScaleX = scaleX * (z !== 0 ? Math.max(0.2, 1 + (z / 600)) : 1);
        const effectiveScaleY = scaleY * (z !== 0 ? Math.max(0.2, 1 + (z / 600)) : 1);
        const hasScale = effectiveScaleX !== 1 || effectiveScaleY !== 1;
        const hasRotate = rotate !== 0;

        if (x !== 0 || y !== 0) {
          transformParts.push(`translate(${x} ${y})`);
        }
        if (hasRotate || hasScale) {
          if (cx !== 0 || cy !== 0) {
            transformParts.push(`translate(${cx} ${cy})`);
            if (hasRotate) transformParts.push(`rotate(${rotate})`);
            if (hasScale) transformParts.push(`scale(${effectiveScaleX.toFixed(3)} ${effectiveScaleY.toFixed(3)})`);
            transformParts.push(`translate(${-cx} ${-cy})`);
          } else {
            if (hasRotate) transformParts.push(`rotate(${rotate})`);
            if (hasScale) transformParts.push(`scale(${effectiveScaleX.toFixed(3)} ${effectiveScaleY.toFixed(3)})`);
          }
        }
        if (origAttr) {
          transformParts.push(origAttr);
        }
        el.setAttribute('transform', transformParts.join(' '));

        if (el.closest('foreignObject') || el.tagName.toLowerCase() === 'div' || el.tagName.toLowerCase() === 'span') {
          // For HTML elements, SVG transform attribute doesn't render; apply as CSS transform on style attribute
          const baseTransform = el.getAttribute('data-base-transform') || '';
          const transformTokens = [];
          if (x !== 0 || y !== 0) transformTokens.push(`translate(${x}px, ${y}px)`);
          if (rotate !== 0) transformTokens.push(`rotate(${rotate}deg)`);
          if (effectiveScaleX !== 1 || effectiveScaleY !== 1) transformTokens.push(`scale(${effectiveScaleX}, ${effectiveScaleY})`);
          if (baseTransform) transformTokens.push(baseTransform);
          const htmlTransform = transformTokens.join(' ') || 'none';

          el.style.transform = htmlTransform;
          el.style.transformOrigin = 'center center';
          const curStyle = (el.getAttribute('style') || '')
            .replace(/transform-origin\s*:\s*[^;]+;?/gi, '')
            .replace(/transform\s*:\s*[^;]+;?/gi, '')
            .trim();
          el.setAttribute('style', `${curStyle ? curStyle + '; ' : ''}transform-origin: center center; transform: ${htmlTransform};`);
        }
      });
    }

    // 3. Apply custom per-element styles (fill, stroke, opacity, glow, blur, brightness)
    if (hasStyles) {
      Object.entries(layerStyles).forEach(([rawId, style]) => {
        if (!style) return;
        const cleanId = String(rawId).replace(/^pf_studio_/i, '');
        const numOnly = cleanId.replace(/\D/g, '');
        const el = svgEl.querySelector(`[data-layer-id="${rawId}"]`) ||
                   svgEl.querySelector(`[data-layer-id="${cleanId}"]`) ||
                   svgEl.querySelector(`[data-layer-id="pf_studio_${cleanId}"]`) ||
                   svgEl.querySelector(`[id="${rawId}"]`) ||
                   svgEl.querySelector(`[id="${cleanId}"]`) ||
                   (numOnly ? svgEl.querySelector(`[data-layer-id="layer_${numOnly}"]`) : null);
        if (!el) return;

        // Custom Fill Color
        if (style.fill) {
          el.setAttribute('fill', style.fill);
          el.style.setProperty('fill', style.fill, 'important');
          if (el.closest('foreignObject') || el.tagName.toLowerCase() === 'div') {
            el.style.setProperty('background-color', style.fill, 'important');
            el.style.setProperty('background', style.fill, 'important');
          }
        }

        // Custom Stroke Color & Width
        if (style.stroke) {
          el.setAttribute('stroke', style.stroke);
          el.style.setProperty('stroke', style.stroke, 'important');
          if (el.closest('foreignObject') || el.tagName.toLowerCase() === 'div') {
            el.style.setProperty('border-color', style.stroke, 'important');
          }
        }
        if (style.strokeWidth !== undefined && style.strokeWidth !== null && style.strokeWidth !== '') {
          el.setAttribute('stroke-width', String(style.strokeWidth));
          el.style.setProperty('stroke-width', `${style.strokeWidth}px`, 'important');
          if (el.closest('foreignObject') || el.tagName.toLowerCase() === 'div') {
            el.style.setProperty('border-width', `${style.strokeWidth}px`, 'important');
            el.style.setProperty('border-style', 'solid', 'important');
          }
        }

        // Custom Opacity
        if (style.opacity !== undefined && style.opacity !== null && style.opacity !== '') {
          el.setAttribute('opacity', String(style.opacity));
          el.style.setProperty('opacity', String(style.opacity), 'important');
        }

        // Custom Filters & Effects (Glow, Blur, Brightness, 3D Extrusion)
        const filters = [];
        if (style.glow && style.glow.enabled && Number(style.glow.radius) > 0) {
          const glowColor = style.glow.color || '#38bdf8';
          const glowRadius = Number(style.glow.radius);
          filters.push(`drop-shadow(0 0 ${glowRadius}px ${glowColor}) drop-shadow(0 0 ${Math.max(1, Math.round(glowRadius * 0.4))}px ${glowColor})`);
        }
        if (style.blur && Number(style.blur) > 0) {
          filters.push(`blur(${style.blur}px)`);
        }
        if (style.brightness !== undefined && Number(style.brightness) !== 100) {
          filters.push(`brightness(${style.brightness}%)`);
        }
        if (style.extrusion && Number(style.extrusion.depth) > 0) {
          const extDepth = Math.min(40, Math.round(Number(style.extrusion.depth)));
          const extColor = style.extrusion.color || 'rgba(0,0,0,0.65)';
          const extAngle = style.extrusion.angle !== undefined ? style.extrusion.angle : 45;
          const rad = (extAngle * Math.PI) / 180;
          const normX = Math.cos(rad);
          const normY = Math.sin(rad);
          const steps = extDepth <= 4
            ? Array.from({ length: extDepth }, (_, i) => i + 1)
            : [1, Math.round(extDepth * 0.35), Math.round(extDepth * 0.7), extDepth];
          steps.forEach(s => {
            const sx = (normX * s).toFixed(1);
            const sy = (normY * s).toFixed(1);
            filters.push(`drop-shadow(${sx}px ${sy}px 0px ${extColor})`);
          });
          const endX = (normX * extDepth).toFixed(1);
          const endY = (normY * extDepth + 2).toFixed(1);
          const blur = Math.max(2, Math.round(extDepth * 0.35));
          filters.push(`drop-shadow(${endX}px ${endY}px ${blur}px rgba(0,0,0,0.45))`);
        }
        if (style.customFilter) {
          filters.push(style.customFilter);
        }

        if (filters.length > 0) {
          const filterStr = filters.join(' ');
          el.style.setProperty('filter', filterStr, 'important');
        }
      });
    }

    const serializer = new XMLSerializer();
    return serializer.serializeToString(doc);
  } catch (err) {
    console.error('Error applying layer transforms and styles:', err);
    return svgCode;
  }
}

/**
 * Calculates the bounding box of all active/visible artwork elements inside an SVG container
 * in native SVG viewBox coordinate space.
 * Includes all translated, rotated, scaled, duplicated elements, as well as their
 * stroke-width, blur, and glow/drop-shadow effect spreads so they can be auto-fitted
 * onto the exported canvas without any clipping.
 */
export function calculateArtworkBounds(
  svgContainerEl,
  paddingPercent = 0.08,
  deletedLayerIds = [],
  keepSquare = false,
  layerStyles = {},
  adjustments = {}
) {
  if (!svgContainerEl) return null;
  const svgEl = svgContainerEl.tagName?.toLowerCase() === 'svg'
    ? svgContainerEl
    : svgContainerEl.querySelector('svg');
  if (!svgEl) return null;

  const svgRect = svgEl.getBoundingClientRect();
  if (!svgRect || svgRect.width <= 0 || svgRect.height <= 0) return null;

  // Read native viewBox of the SVG
  let vbX = 0, vbY = 0, vbW = 100, vbH = 100;
  const vbAttr = svgEl.getAttribute('viewBox');
  if (vbAttr) {
    const parts = vbAttr.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts.every(n => !isNaN(n))) {
      [vbX, vbY, vbW, vbH] = parts;
    }
  }

  const scaleX = vbW / svgRect.width;
  const scaleY = vbH / svgRect.height;

  // Global adjustments effect spreads
  const globalGlowRadius = adjustments?.shadowBlur ? Number(adjustments.shadowBlur) : 0;
  const globalBlurRadius = adjustments?.blur ? Number(adjustments.blur) : 0;

  // Find all leaf visual nodes (shapes, paths, rects, circles, texts, and foreign HTML visual elements)
  const visualTags = ['path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'line', 'text', 'div', 'span', 'section', 'p', 'button', 'a'];
  const nodes = Array.from(svgEl.querySelectorAll('*')).filter(el => {
    const tag = el.tagName.toLowerCase();
    if (['defs', 'clippath', 'mask', 'filter', 'metadata', 'style', 'title', 'desc'].includes(tag)) return false;
    if (isSystemWrapper(el)) return false;
    if (el.getAttribute('display') === 'none' || el.getAttribute('visibility') === 'hidden') return false;
    if (el.getAttribute('opacity') === '0' || el.style.opacity === '0') return false;

    // Check if element is in deletedLayerIds
    const rawId = el.getAttribute('data-layer-id');
    const cleanId = rawId ? rawId.replace(/^pf_studio_/i, '') : null;
    if (rawId && deletedLayerIds && (deletedLayerIds.includes(rawId) || (cleanId && deletedLayerIds.includes(cleanId)))) return false;

    // Filter out invisible guide rects and full-canvas background rects with no visible fill or stroke
    const fill = el.getAttribute('fill') || el.style.fill || '';
    const stroke = el.getAttribute('stroke') || el.style.stroke || '';
    const isNoneFill = !fill || fill === 'none' || fill === 'transparent';
    const isNoneStroke = !stroke || stroke === 'none' || stroke === 'transparent' || el.getAttribute('stroke-width') === '0';
    if (!el.closest('foreignObject') && isNoneFill && isNoneStroke) return false;

    // Filter out elements that are pure full-size transparent background rects
    if (tag === 'rect') {
      const w = el.getAttribute('width');
      const h = el.getAttribute('height');
      if ((w === '100%' || w === String(vbW)) && (h === '100%' || h === String(vbH)) && isNoneFill) {
        return false;
      }
    }

    return visualTags.includes(tag) && el.children.length === 0;
  });

  if (nodes.length === 0) return null;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let usedBBox = false;

  // Helper to calculate effect spread for an element (glow, blur, stroke, shadow offsets) in SVG viewBox space
  const getNodeSpread = (node) => {
    const rawId = node.getAttribute('data-layer-id');
    const cleanId = rawId ? String(rawId).replace(/^pf_studio_/i, '') : '';
    const numOnly = cleanId.replace(/\D/g, '');
    const style = (layerStyles && (layerStyles[rawId] || layerStyles[cleanId] || (numOnly ? layerStyles[`layer_${numOnly}`] : null))) || {};

    // 1. Glow Spread (per-layer + global shadowBlur)
    let glowRadius = globalGlowRadius;
    if (style.glow && style.glow.enabled) {
      glowRadius = Math.max(glowRadius, Number(style.glow.radius !== undefined ? style.glow.radius : 14));
    }
    const inlineFilter = (node.getAttribute('style') || '') + ' ' + (node.style?.filter || '');
    let dsDx = 0;
    let dsDy = 0;
    const dsDetailedMatch = inlineFilter.match(/drop-shadow\(\s*([-\d.]+)px\s+([-\d.]+)px\s+([-\d.]+)px/i);
    if (dsDetailedMatch) {
      dsDx = Math.abs(parseFloat(dsDetailedMatch[1]) || 0);
      dsDy = Math.abs(parseFloat(dsDetailedMatch[2]) || 0);
      glowRadius = Math.max(glowRadius, parseFloat(dsDetailedMatch[3]) || 0);
    } else {
      const dsSimpleMatch = inlineFilter.match(/drop-shadow\([^)]*?\s([0-9.]+)px/i);
      if (dsSimpleMatch && dsSimpleMatch[1]) {
        glowRadius = Math.max(glowRadius, Number(dsSimpleMatch[1]));
      }
    }
    if (style.extrusion && Number(style.extrusion.depth) > 0) {
      const extDepth = Number(style.extrusion.depth);
      dsDx += extDepth;
      dsDy += extDepth;
    }

    // Inspect SVG <filter> definition if element uses filter="url(#...)"
    const filterAttr = node.getAttribute('filter') || '';
    const filterUrlMatch = filterAttr.match(/url\(#([^)]+)\)/i);
    if (filterUrlMatch && filterUrlMatch[1]) {
      try {
        const filterEl = svgEl.querySelector(`filter[id="${filterUrlMatch[1]}"]`);
        if (filterEl) {
          const feBlur = filterEl.querySelector('feGaussianBlur');
          if (feBlur) {
            const stdDev = parseFloat(feBlur.getAttribute('stdDeviation') || '0') || 0;
            glowRadius = Math.max(glowRadius, stdDev);
          }
          const feDrop = filterEl.querySelector('feDropShadow');
          if (feDrop) {
            const stdDev = parseFloat(feDrop.getAttribute('stdDeviation') || '0') || 0;
            const dx = Math.abs(parseFloat(feDrop.getAttribute('dx') || '0') || 0);
            const dy = Math.abs(parseFloat(feDrop.getAttribute('dy') || '0') || 0);
            dsDx = Math.max(dsDx, dx);
            dsDy = Math.max(dsDy, dy);
            glowRadius = Math.max(glowRadius, stdDev);
          }
        }
      } catch (_) {}
    }

    // Drop shadow light diffuses out: Gaussian tails (1.5x radius) + shadow offset
    const effectiveGlowRadius = Math.max(glowRadius, glowRadius * Math.max(scaleX, 1));
    const glowSpread = glowRadius > 0 ? (effectiveGlowRadius * 1.5 + Math.max(dsDx, dsDy) + 4) : (Math.max(dsDx, dsDy) > 0 ? Math.max(dsDx, dsDy) + 4 : 0);

    // 2. Blur Spread (per-layer + global blur)
    let blurRadius = globalBlurRadius;
    if (style.blur && Number(style.blur) > 0) {
      blurRadius = Math.max(blurRadius, Number(style.blur));
    }
    const blurMatch = inlineFilter.match(/blur\(([0-9.]+)px\)/i);
    if (blurMatch && blurMatch[1]) {
      blurRadius = Math.max(blurRadius, Number(blurMatch[1]));
    }
    // Gaussian blur 3-sigma tails spread out to ~3.5x radius in all directions
    const effectiveBlurRadius = Math.max(blurRadius, blurRadius * Math.max(scaleY, 1));
    const blurSpread = blurRadius > 0 ? (effectiveBlurRadius * 3.5 + 12) : 0;

    // 3. Stroke Spread (stroke-width + miter safety)
    const strokeAttr = parseFloat(node.getAttribute('stroke-width') || node.style?.strokeWidth || '0') || 0;
    const customStrokeW = style.strokeWidth !== undefined ? parseFloat(style.strokeWidth) : 0;
    const strokeW = Math.max(strokeAttr, customStrokeW);
    const strokeSpread = strokeW > 0 ? (strokeW * 1.5 + 4) : 0;

    return glowSpread + blurSpread + strokeSpread;
  };

  // Try native SVG getBBox() transformed via CTM to bypass screen zoom/pan distortion
  try {
    const svgCTM = svgEl.getScreenCTM();
    if (svgCTM) {
      const invSvgCTM = svgCTM.inverse();
      nodes.forEach(node => {
        try {
          if (typeof node.getBBox === 'function') {
            const bbox = node.getBBox();
            if (bbox && (bbox.width > 0 || bbox.height > 0)) {
              const nodeCTM = node.getScreenCTM();
              if (nodeCTM) {
                const matrix = invSvgCTM.multiply(nodeCTM);
                const spread = getNodeSpread(node);
                // Expand local bbox with effect spread so glow and blur are fully included
                const lx1 = bbox.x - spread;
                const ly1 = bbox.y - spread;
                const lx2 = bbox.x + bbox.width + spread;
                const ly2 = bbox.y + bbox.height + spread;

                const corners = [
                  { x: lx1, y: ly1 },
                  { x: lx2, y: ly1 },
                  { x: lx1, y: ly2 },
                  { x: lx2, y: ly2 }
                ];
                corners.forEach(pt => {
                  const tx = pt.x * matrix.a + pt.y * matrix.c + matrix.e;
                  const ty = pt.x * matrix.b + pt.y * matrix.d + matrix.f;
                  const vx = tx;
                  const vy = ty;
                  if (vx < minX) minX = vx;
                  if (vy < minY) minY = vy;
                  if (vx > maxX) maxX = vx;
                  if (vy > maxY) maxY = vy;
                });
                usedBBox = true;
              }
            }
          }
        } catch (_) {}
      });
    }
  } catch (_) {}

  let svgMinX, svgMinY, svgMaxX, svgMaxY;
  if (usedBBox && isFinite(minX) && isFinite(minY)) {
    svgMinX = minX;
    svgMinY = minY;
    svgMaxX = maxX;
    svgMaxY = maxY;
  } else {
    // Screen bounding rect fallback
    minX = Infinity; minY = Infinity; maxX = -Infinity; maxY = -Infinity;
    nodes.forEach(node => {
      const r = node.getBoundingClientRect();
      if (r.width > 0 || r.height > 0) {
        const spread = getNodeSpread(node);
        const screenSpreadX = spread / scaleX;
        const screenSpreadY = spread / scaleY;
        if (r.left - screenSpreadX < minX) minX = r.left - screenSpreadX;
        if (r.top - screenSpreadY < minY) minY = r.top - screenSpreadY;
        if (r.right + screenSpreadX > maxX) maxX = r.right + screenSpreadX;
        if (r.bottom + screenSpreadY > maxY) maxY = r.bottom + screenSpreadY;
      }
    });

    if (!isFinite(minX) || !isFinite(minY)) return null;

    // Convert screen coordinates to native SVG viewBox coordinates
    svgMinX = vbX + (minX - svgRect.left) * scaleX;
    svgMinY = vbY + (minY - svgRect.top) * scaleY;
    svgMaxX = vbX + (maxX - svgRect.left) * scaleX;
    svgMaxY = vbY + (maxY - svgRect.top) * scaleY;
  }

  const contentWidth = svgMaxX - svgMinX;
  const contentHeight = svgMaxY - svgMinY;

  if (contentWidth <= 0 || contentHeight <= 0) return null;

  // Generous breathing frame padding ("thodi door par cut hona chaiye")
  // Ensures elements, outer glows, shadows, and blur are comfortably spaced inside the frame
  const padRatio = typeof paddingPercent === 'number' && !isNaN(paddingPercent)
    ? paddingPercent
    : 0.08;
  const maxContentDim = Math.max(contentWidth, contentHeight);
  const pad = Math.max(0, Math.round(maxContentDim * padRatio));

  const paddedMinX = svgMinX - pad;
  const paddedMinY = svgMinY - pad;
  const paddedW = contentWidth + (pad * 2);
  const paddedH = contentHeight + (pad * 2);

  if (keepSquare) {
    const maxDim = Math.max(paddedW, paddedH);
    const squareMinX = paddedMinX - ((maxDim - paddedW) / 2);
    const squareMinY = paddedMinY - ((maxDim - paddedH) / 2);
    return {
      minX: Number(squareMinX.toFixed(2)),
      minY: Number(squareMinY.toFixed(2)),
      width: Number(maxDim.toFixed(2)),
      height: Number(maxDim.toFixed(2)),
      contentWidth: Number(contentWidth.toFixed(2)),
      contentHeight: Number(contentHeight.toFixed(2))
    };
  }

  // TIGHT CROPPED BOUNDS: Frame ends with comfortable breathing padding around outermost elements and glows
  return {
    minX: Number(paddedMinX.toFixed(2)),
    minY: Number(paddedMinY.toFixed(2)),
    width: Number(paddedW.toFixed(2)),
    height: Number(paddedH.toFixed(2)),
    contentWidth: Number(contentWidth.toFixed(2)),
    contentHeight: Number(contentHeight.toFixed(2))
  };
}

