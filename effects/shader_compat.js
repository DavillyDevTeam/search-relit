'use strict';

import Clutter from 'gi://Clutter';
import Cogl from 'gi://Cogl';
import GObject from 'gi://GObject';

export const ShaderEffectBase = Clutter.ShaderEffect;

export function usesSnippetPipeline() {
  return typeof Clutter.ShaderEffect.prototype.set_shader_source !== 'function';
}

export function applyShaderSource(effect, source) {
  effect._snippetSource = source;
  if (typeof effect.set_shader_source === 'function') {
    effect.set_shader_source(source);
  }
}

function splitGlsl(source) {
  const match = source.match(/void\s+main\s*\([^)]*\)\s*\{/);
  if (!match) {
    return { declarations: '', body: source.trim() };
  }

  const declarations = source.slice(0, match.index).trim();
  let body = source.slice(match.index + match[0].length);
  body = body.replace(/}\s*$/, '').trim();
  return { declarations, body };
}

function createSnippet(source) {
  const { declarations, body } = splitGlsl(source || '');
  const snippet = Cogl.Snippet.new(
    Cogl.SnippetHook.FRAGMENT,
    declarations,
    null,
  );
  snippet.set_replace(body);
  return snippet;
}

function copyNonVfunc(from, to) {
  for (const name of Object.getOwnPropertyNames(from)) {
    if (name === 'constructor' || name.startsWith('vfunc_')) {
      continue;
    }
    Object.defineProperty(to, name, Object.getOwnPropertyDescriptor(from, name));
  }
}

// GJS only binds get_static_snippet from a class-body method, and Shell 51
// requires that vfunc. Shell 50 rejects the same vfunc at registerClass.
export function registerShaderEffect(klass) {
  if (!usesSnippetPipeline()) {
    return GObject.registerClass({}, klass);
  }

  class SnippetShaderEffect extends Clutter.ShaderEffect {
    vfunc_get_static_snippet() {
      return createSnippet(this._snippetSource);
    }

    vfunc_paint_target(paint_node = null, paint_context = null) {
      const paint = klass.prototype.vfunc_paint_target;
      if (paint) {
        return paint.call(this, paint_node, paint_context);
      }
      if (paint_node && paint_context) {
        return super.vfunc_paint_target(paint_node, paint_context);
      }
      if (paint_node) {
        return super.vfunc_paint_target(paint_node);
      }
      return super.vfunc_paint_target();
    }
  }

  copyNonVfunc(klass.prototype, SnippetShaderEffect.prototype);

  const typeName = klass.name ? `${klass.name}Snippet` : undefined;
  return GObject.registerClass(
    typeName ? { GTypeName: typeName } : {},
    SnippetShaderEffect,
  );
}
