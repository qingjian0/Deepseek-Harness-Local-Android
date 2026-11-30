/**
 * Android Deep Mist visual layer.
 *
 * Uses the official ui-theme token override service. It deliberately does not
 * rewrite component DOM, selectors, layout state, or the user's light/dark/system
 * preference. The override is disposed with the plugin lifecycle.
 */
window.__ModuleLoader__.load({
  id: "dsh-android-deep-mist-theme",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    /** The official theme runtime is injected by the DSH client module loader. */
    var inject = ["theme"];
    var name = "dsh-android-deep-mist-theme";

    /**
     * Two-mode alias tokens: neutral blue-grey surfaces, readable slate text,
     * and a restrained blue primary action. Semantic success/warning/error
     * colours remain owned by the upstream theme.
     */
    var TOKENS = {
      "--dsw-alias-bg-base": {
        light: "#F3F6FA",
        dark: "#171C25"
      },
      "--dsw-alias-bg-layer-1": {
        light: "#FFFFFF",
        dark: "#202733"
      },
      "--dsw-alias-bg-layer-2": {
        light: "#F9FBFE",
        dark: "#252F3C"
      },
      "--dsw-alias-bg-layer-3": {
        light: "#EDF2F8",
        dark: "#2D3948"
      },
      "--dsw-alias-bg-module-platform": {
        light: "#EDF2F8",
        dark: "#252F3C"
      },
      "--dsw-alias-bg-overlay": {
        light: "#E6EDF5",
        dark: "#344154"
      },
      "--dsw-alias-border-l1": {
        light: "rgba(38, 53, 72, 0.06)",
        dark: "rgba(220, 230, 242, 0.08)"
      },
      "--dsw-alias-border-l2": {
        light: "rgba(38, 53, 72, 0.10)",
        dark: "rgba(220, 230, 242, 0.13)"
      },
      "--dsw-alias-border-l3": {
        light: "rgba(38, 53, 72, 0.14)",
        dark: "rgba(220, 230, 242, 0.18)"
      },
      "--dsw-alias-button-primary-fill": {
        light: "#486B98",
        dark: "#A7C3E8"
      },
      "--dsw-alias-button-primary-hover": {
        light: "#3D5D84",
        dark: "#BDD0EA"
      },
      "--dsw-alias-button-primary-dimmed": {
        light: "#E1EBF7",
        dark: "#30445E"
      },
      "--dsw-alias-button-info-fill": {
        light: "#486B98",
        dark: "#A7C3E8"
      },
      "--dsw-alias-button-info-hover": {
        light: "#3D5D84",
        dark: "#BDD0EA"
      },
      "--dsw-alias-button-ghost-active-fill": {
        light: "#E7EEF6",
        dark: "#344154"
      },
      "--dsw-alias-button-ghost-active-border": {
        light: "#8EA4BF",
        dark: "#607D9E"
      },
      "--dsw-alias-card-fill": {
        light: "#FFFFFF",
        dark: "#202733"
      },
      "--dsw-alias-card-fill-hover": {
        light: "#F3F6FA",
        dark: "#2B3543"
      },
      "--dsw-alias-label-primary": {
        light: "#263548",
        dark: "#E7EDF5"
      },
      "--dsw-alias-label-secondary": {
        light: "#596A7D",
        dark: "#B5C1D0"
      },
      "--dsw-alias-label-tertiary": {
        light: "#5F7186",
        dark: "#8E9BAD"
      },
      "--dsw-alias-label-on-color": {
        light: "#FFFFFF",
        dark: "#1B2736"
      },
      "--dsw-alias-link": {
        light: "#486B98",
        dark: "#A7C3E8"
      },
      "--dsw-alias-markdown-code-block": {
        light: "#EEF2F7",
        dark: "#1C2430"
      },
      "--dsw-alias-markdown-inline-code": {
        light: "#E6EDF5",
        dark: "#2A3544"
      },
      "--dsw-alias-state-business-primary": {
        light: "#486B98",
        dark: "#A7C3E8"
      },
      "--dsw-alias-appearance-selected-fill": {
        light: "#E1EBF7",
        dark: "#30445E"
      },
      "--dsw-alias-appearance-selected-border": {
        light: "#6F88A7",
        dark: "#7796BD"
      },
      "--dsw-alias-interactive-bg-hover": {
        light: "rgba(72, 107, 152, 0.07)",
        dark: "rgba(167, 195, 232, 0.09)"
      },
      "--dsw-alias-interactive-bg-active": {
        light: "rgba(72, 107, 152, 0.12)",
        dark: "rgba(167, 195, 232, 0.15)"
      }
    };

    function apply(ctx) {
      // Cordis owns cleanup; disabling/reloading the plugin restores upstream tokens.
      ctx.effect(function () {
        return ctx.theme.overrideTokens("dsh-android-deep-mist-theme", TOKENS);
      });
    }

    exports.apply = apply;
    return module.exports;
  },
});
