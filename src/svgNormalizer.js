// Universal SVG & Vector Normalizer for Vectorderry
// Standardizes any arbitrary SVG, pasted Figma/Illustrator code, or HTML+CSS
// so that all Studio controllers (Color Picker, 29+ Shaders, Stroke Weight, Layers, 3D Tilt)
// operate with 100% native fidelity.

import { normalizeColor } from './colorUtils.js';

/**
 * Universal SVG Sanitizer and Normalizer
 * @param {string} rawSvg - The raw SVG string or markup
 * @param {object} options - Configuration options
 * @returns {string} - Clean, standardized SVG code
 */
export function normalizeAndSanitizeSvg(rawSvg, options = {}) {
  if (!rawSvg || typeof rawSvg !== 'string') return rawSvg;
  let str = rawSvg.trim();

  // 1. Data URI detection: data:image/svg+xml;base64,... or data:image/svg+xml;utf8,...
  if (str.startsWith('data:image/svg+xml')) {
    try {
      if (str.includes(';base64,')) {
        const b64 = str.split(';base64,')[1];
        str = atob(b64).trim();
      } else if (str.includes(',')) {
        const urlEncoded = str.substring(str.indexOf(',') + 1);
        str = decodeURIComponent(urlEncoded).trim();
      }
    } catch (e) {
      console.warn('Failed to parse SVG data URI:', e);
    }
  }

  // 2. Strip XML declaration, DOCTYPE, and comments
  str = str.replace(/<\?xml[\s\S]*?\?>/gi, '');
  str = str.replace(/<!DOCTYPE[\s\S]*?>/gi, '');
  str = str.replace(/<!--[\s\S]*?-->/g, '');

  // 3. Extract the root <svg>...</svg>
  const lower = str.toLowerCase();
  const svgStart = lower.indexOf('<svg');
  if (svgStart !== -1) {
    const svgEnd = lower.lastIndexOf('</svg>');
    if (svgEnd !== -1 && svgEnd > svgStart) {
      str = str.substring(svgStart, svgEnd + 6).trim();
    }
  }

  if (typeof window === 'undefined' || !window.DOMParser) {
    return str;
  }

  try {
    const parser = new DOMParser();
    let doc = parser.parseFromString(str, 'image/svg+xml');
    let parserError = doc.querySelector('parsererror');

    // If XML parser fails, attempt HTML parser recovery (e.g. unclosed tags or HTML wrappers)
    if (parserError) {
      const htmlDoc = parser.parseFromString(str, 'text/html');
      const htmlSvg = htmlDoc.querySelector('svg');
      if (htmlSvg) {
        const serializer = new XMLSerializer();
        const recoveredStr = serializer.serializeToString(htmlSvg);
        doc = parser.parseFromString(recoveredStr, 'image/svg+xml');
        parserError = doc.querySelector('parsererror');
      }
    }

    if (parserError) {
      console.warn('SVG parse error in normalizeAndSanitizeSvg, using fallback:', parserError.textContent);
      return str;
    }

    const svgEl = doc.querySelector('svg');
    if (!svgEl) return str;

    // -------------------------------------------------------------
    // A. XMLNS & ATTRIBUTE STANDARDIZATION
    // -------------------------------------------------------------
    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    if (str.includes('xlink:') || str.includes('xlink=')) {
      svgEl.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    }

    // -------------------------------------------------------------
    // B. VIEWBOX & DIMENSIONS (100% Responsive & Scalable)
    // -------------------------------------------------------------
    let curViewBox = svgEl.getAttribute('viewBox') || svgEl.getAttribute('viewbox');
    const widthAttr = svgEl.getAttribute('width');
    const heightAttr = svgEl.getAttribute('height');

    let vbW = 0;
    let vbH = 0;

    if (curViewBox) {
      const parts = curViewBox.trim().split(/[\s,]+/).map(parseFloat);
      if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
        vbW = parts[2];
        vbH = parts[3];
      }
    }

    // If missing viewBox, infer from width/height attributes
    if (!vbW || !vbH) {
      const numW = parseFloat(widthAttr);
      const numH = parseFloat(heightAttr);
      if (numW > 0 && numH > 0) {
        vbW = numW;
        vbH = numH;
        svgEl.setAttribute('viewBox', `0 0 ${vbW} ${vbH}`);
      } else {
        // Default standard icon viewport
        vbW = 24;
        vbH = 24;
        svgEl.setAttribute('viewBox', '0 0 24 24');
      }
    }

    // Always ensure width and height are responsive 100% so Studio can scale freely
    svgEl.setAttribute('width', '100%');
    svgEl.setAttribute('height', '100%');

    // -------------------------------------------------------------
    // C. UNIQUE ID PREFIXING (Prevents Gradient & ClipPath Collisions)
    // -------------------------------------------------------------
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    const idPrefix = `vd_${Math.abs(hash).toString(36)}_`;
    const idMap = new Map();
    const idElements = svgEl.querySelectorAll('[id]');

    idElements.forEach((el) => {
      const oldId = el.getAttribute('id');
      // Do not rename studio layer IDs or already prefixed IDs
      if (oldId && !oldId.startsWith('layer_') && !oldId.startsWith('vd_') && !oldId.startsWith('pf_')) {
        const cleanId = oldId.replace(/[^a-zA-Z0-9_-]/g, '');
        const newId = `${idPrefix}${cleanId}`;
        idMap.set(oldId, newId);
        el.setAttribute('id', newId);
      }
    });

    if (idMap.size > 0) {
      // Update all references in the SVG
      const allEls = svgEl.querySelectorAll('*');
      allEls.forEach((el) => {
        ['fill', 'stroke', 'filter', 'clip-path', 'mask', 'marker-start', 'marker-end', 'marker-mid'].forEach((attr) => {
          const val = el.getAttribute(attr);
          if (val && val.includes('url(#')) {
            let updated = val;
            idMap.forEach((newId, oldId) => {
              if (updated.includes(`url(#${oldId})`)) {
                updated = updated.split(`url(#${oldId})`).join(`url(#${newId})`);
              }
            });
            if (updated !== val) el.setAttribute(attr, updated);
          }
        });

        // Check xlink:href and href
        ['href', 'xlink:href'].forEach((attr) => {
          const val = el.getAttribute(attr);
          if (val && val.startsWith('#')) {
            const refId = val.slice(1);
            if (idMap.has(refId)) {
              el.setAttribute(attr, `#${idMap.get(refId)}`);
            }
          }
        });

        // Check inline style
        const style = el.getAttribute('style');
        if (style && style.includes('url(#')) {
          let updatedStyle = style;
          idMap.forEach((newId, oldId) => {
            if (updatedStyle.includes(`url(#${oldId})`)) {
              updatedStyle = updatedStyle.split(`url(#${oldId})`).join(`url(#${newId})`);
            }
          });
          if (updatedStyle !== style) el.setAttribute('style', updatedStyle);
        }
      });
    }

    // -------------------------------------------------------------
    // D. FLATTEN <style> CSS RULES INTO SVG PRESENTATION ATTRIBUTES
    // (Crucial: CSS rules override setAttribute in SVG. Flattening lets
    // Studio color picker, universal stroke, and 29 shaders work 100%!)
    // -------------------------------------------------------------
    const styleTags = svgEl.querySelectorAll('style');
    styleTags.forEach((styleTag) => {
      // Don't flatten foreignObject styles (HTML elements need CSS)
      if (styleTag.closest('foreignObject')) return;

      const rawCssText = styleTag.textContent || '';
      const cssText = rawCssText
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/<!\[CDATA\[/gi, '')
        .replace(/\]\]>/g, '');
      // Match rules like: .st0 { fill: #231f20; stroke: #ffffff; }
      const ruleRegex = /([^{]+)\{([^}]+)\}/g;
      let match;
      let allRulesFlattened = true;

      while ((match = ruleRegex.exec(cssText)) !== null) {
        const rawSelector = match[1].trim();
        const declarations = match[2].trim();
        if (!rawSelector || rawSelector.startsWith('@')) {
          allRulesFlattened = false;
          continue;
        }

        // Extract properties
        const fillMatch = declarations.match(/(?:^|;)\s*fill\s*:\s*([^;!]+)(?:!important)?/i);
        const strokeMatch = declarations.match(/(?:^|;)\s*stroke\s*:\s*([^;!]+)(?:!important)?/i);
        const strokeWidthMatch = declarations.match(/(?:^|;)\s*stroke-width\s*:\s*([^;!]+)(?:!important)?/i);
        const strokeLinecapMatch = declarations.match(/(?:^|;)\s*stroke-linecap\s*:\s*([^;!]+)(?:!important)?/i);
        const strokeLinejoinMatch = declarations.match(/(?:^|;)\s*stroke-linejoin\s*:\s*([^;!]+)(?:!important)?/i);
        const opacityMatch = declarations.match(/(?:^|;)\s*opacity\s*:\s*([^;!]+)(?:!important)?/i);

        try {
          // Find elements matching selector
          const matchedEls = svgEl.querySelectorAll(rawSelector);
          matchedEls.forEach((el) => {
            if (el.closest('foreignObject')) return;
            if (fillMatch && !el.hasAttribute('fill')) el.setAttribute('fill', fillMatch[1].trim());
            if (strokeMatch && !el.hasAttribute('stroke')) el.setAttribute('stroke', strokeMatch[1].trim());
            if (strokeWidthMatch && !el.hasAttribute('stroke-width')) el.setAttribute('stroke-width', strokeWidthMatch[1].trim().replace('px', ''));
            if (strokeLinecapMatch && !el.hasAttribute('stroke-linecap')) el.setAttribute('stroke-linecap', strokeLinecapMatch[1].trim());
            if (strokeLinejoinMatch && !el.hasAttribute('stroke-linejoin')) el.setAttribute('stroke-linejoin', strokeLinejoinMatch[1].trim());
            if (opacityMatch && !el.hasAttribute('opacity')) el.setAttribute('opacity', opacityMatch[1].trim());
          });
        } catch (_) {
          allRulesFlattened = false;
        }
      }

      // Remove the style tag only if all its visual styling was safely flattened
      if (allRulesFlattened && !cssText.includes('@keyframes') && !cssText.includes('@font-face')) {
        styleTag.remove();
      }
    });

    // -------------------------------------------------------------
    // E. PROMOTE INLINE style="..." TO PRESENTATION ATTRIBUTES
    // -------------------------------------------------------------
    const allShapes = svgEl.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, line, g, text');
    allShapes.forEach((el) => {
      if (el.closest('foreignObject')) return;

      const style = el.getAttribute('style');
      if (style) {
        const decls = style.split(';').map(d => d.trim()).filter(Boolean);
        const remainingDecls = [];

        decls.forEach((d) => {
          const colonIdx = d.indexOf(':');
          if (colonIdx === -1) return;
          const prop = d.slice(0, colonIdx).trim().toLowerCase();
          const val = d.slice(colonIdx + 1).replace(/!important/i, '').trim();

          if (prop === 'fill') el.setAttribute('fill', val);
          else if (prop === 'stroke') el.setAttribute('stroke', val);
          else if (prop === 'stroke-width') el.setAttribute('stroke-width', val.replace('px', ''));
          else if (prop === 'stroke-linecap') el.setAttribute('stroke-linecap', val);
          else if (prop === 'stroke-linejoin') el.setAttribute('stroke-linejoin', val);
          else if (prop === 'opacity') el.setAttribute('opacity', val);
          else if (prop === 'fill-opacity') el.setAttribute('fill-opacity', val);
          else if (prop === 'stroke-opacity') el.setAttribute('stroke-opacity', val);
          else if (prop === 'fill-rule') el.setAttribute('fill-rule', val);
          else remainingDecls.push(d);
        });

        if (remainingDecls.length > 0) {
          el.setAttribute('style', remainingDecls.join('; '));
        } else {
          el.removeAttribute('style');
        }
      }
    });

    // -------------------------------------------------------------
    // F. DEFAULT MISSING FILLS (So Color Picker Finds Them!)
    // By SVG standard, shapes without fill or stroke default to black,
    // but without an explicit fill attribute, color pickers cannot inspect it.
    // -------------------------------------------------------------
    const visualLeaves = svgEl.querySelectorAll('path, circle, ellipse, polygon, polyline, rect');
    visualLeaves.forEach((el) => {
      if (el.closest('defs, clipPath, mask, pattern, foreignObject')) return;

      const hasFill = el.hasAttribute('fill');
      const hasStroke = el.hasAttribute('stroke');
      const inheritedFillEl = !hasFill ? el.parentElement?.closest('[fill]') : null;
      const inheritedStrokeEl = !hasStroke ? el.parentElement?.closest('[stroke]') : null;

      if (!hasFill && inheritedFillEl) {
        el.setAttribute('fill', inheritedFillEl.getAttribute('fill'));
      } else if (!hasFill && !hasStroke && !inheritedStrokeEl) {
        // Explicitly set default black only when neither self nor ancestor defines fill/stroke
        el.setAttribute('fill', '#000000');
      } else if (hasFill && el.getAttribute('fill') === 'currentColor') {
        // If currentColor, make it explicit so palette replacements work seamlessly
        el.setAttribute('fill', '#000000');
      }
    });

    // -------------------------------------------------------------
    // G. REMOVE ARTIFACT FULL-CANVAS WHITE/DARK BACKDROP RECTANGLES
    // (Common Figma/Illustrator export annoyance that blocks studio shaders)
    // -------------------------------------------------------------
    if (options.removeBackdropRect !== false) {
      const firstShape = svgEl.querySelector('rect');
      if (firstShape && !firstShape.closest('defs, clipPath, mask, pattern, foreignObject')) {
        const rx = parseFloat(firstShape.getAttribute('x') || '0');
        const ry = parseFloat(firstShape.getAttribute('y') || '0');
        const rw = firstShape.getAttribute('width');
        const rh = firstShape.getAttribute('height');
        const fill = firstShape.getAttribute('fill');

        const isFullWidth = rw === '100%' || (vbW && Math.abs(parseFloat(rw) - vbW) < 1.5);
        const isFullHeight = rh === '100%' || (vbH && Math.abs(parseFloat(rh) - vbH) < 1.5);

        // If it's a plain solid background rect covering the entire artboard, remove it
        if (rx === 0 && ry === 0 && isFullWidth && isFullHeight) {
          const normFill = normalizeColor(fill);
          // If solid white, black, or matching canvas background, remove it so shaders apply to foreground icon
          if (normFill === '#ffffff' || normFill === '#000000' || normFill === '#0f172a' || normFill === '#1e293b') {
            // Only remove if there are other shapes inside the SVG
            if (visualLeaves.length > 1) {
              firstShape.remove();
            }
          }
        }
      }
    }

    // -------------------------------------------------------------
    // H. REMOVE ARTBOARD-LEVEL CLIP-PATHS & UNLOCK FREE LAYER MOVEMENT
    // Figma & Illustrator wrap artboards in <g clip-path="url(#clip0)">
    // with a full-canvas rect. This causes elements to crop/disappear
    // when dragged or transformed across the studio canvas!
    // -------------------------------------------------------------
    const clipPaths = svgEl.querySelectorAll('clipPath');
    const artboardClipIds = new Set();

    clipPaths.forEach((cp) => {
      const cpId = cp.getAttribute('id');
      if (!cpId) return;

      const shapesInClip = cp.querySelectorAll('rect, path, polygon');
      // If clipPath contains a single rect/shape covering the full viewBox or canvas
      if (shapesInClip.length === 1) {
        const shape = shapesInClip[0];
        const tag = shape.tagName.toLowerCase();
        let isFullCover = false;

        if (tag === 'rect') {
          const rx = parseFloat(shape.getAttribute('x') || '0');
          const ry = parseFloat(shape.getAttribute('y') || '0');
          const rw = shape.getAttribute('width');
          const rh = shape.getAttribute('height');

          const numW = parseFloat(rw);
          const numH = parseFloat(rh);

          const wMatches = rw === '100%' || (vbW && numW >= vbW * 0.85);
          const hMatches = rh === '100%' || (vbH && numH >= vbH * 0.85);

          if (rx <= 1 && ry <= 1 && wMatches && hMatches) {
            isFullCover = true;
          }
        }

        if (isFullCover) {
          artboardClipIds.add(cpId);
          cp.remove();
        }
      }
    });

    // Remove clip-path references to artboard clips or on container <g> tags wrapping multiple visual layers
    const allGroups = svgEl.querySelectorAll('g');
    allGroups.forEach((g) => {
      const clipAttr = g.getAttribute('clip-path') || '';
      if (clipAttr) {
        let isArtboard = false;
        artboardClipIds.forEach((id) => {
          if (clipAttr.includes(id)) isArtboard = true;
        });

        // Also if the group wraps visual children (multiple paths/shapes), container clipping crops layers on drag
        const visualChildCount = g.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, line, text').length;
        if (isArtboard || visualChildCount > 1) {
          g.removeAttribute('clip-path');
        }
      }

      // Ensure overflow visible on groups
      if (g.getAttribute('overflow') === 'hidden') {
        g.removeAttribute('overflow');
      }
      const gStyle = g.getAttribute('style') || '';
      if (gStyle.includes('overflow')) {
        g.setAttribute('style', gStyle.replace(/overflow\s*:\s*[^;]+;?/gi, 'overflow: visible;'));
      }
    });

    // -------------------------------------------------------------
    // I. EXPAND SVG FILTER REGIONS & GUARANTEE ROOT OVERFLOW VISIBLE
    // Prevents glowing edges, drop shadows, or dragged layers from cutting off
    // -------------------------------------------------------------
    const filterEls = svgEl.querySelectorAll('filter');
    filterEls.forEach((f) => {
      f.setAttribute('x', '-400%');
      f.setAttribute('y', '-400%');
      f.setAttribute('width', '900%');
      f.setAttribute('height', '900%');
    });

    svgEl.setAttribute('overflow', 'visible');
    const curSvgStyle = svgEl.getAttribute('style') || '';
    if (!curSvgStyle.includes('overflow')) {
      svgEl.setAttribute('style', `${curSvgStyle ? curSvgStyle + '; ' : ''}overflow: visible !important;`);
    } else {
      svgEl.setAttribute('style', curSvgStyle.replace(/overflow\s*:\s*[^;]+;?/gi, 'overflow: visible !important;'));
    }

    const serializer = new XMLSerializer();
    return serializer.serializeToString(svgEl);
  } catch (err) {
    console.warn('normalizeAndSanitizeSvg encountered an issue, returning raw:', err);
    return str;
  }
}
