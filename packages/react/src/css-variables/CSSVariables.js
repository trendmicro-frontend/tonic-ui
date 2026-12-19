import { Global } from '@emotion/react';
import { ensurePlainObject } from 'ensure-type';
import React, { useCallback } from 'react';
import { getModeBindings } from '../theme/utils/css-vars';

const CSSVariables = () => {
  const styles = useCallback((theme) => {
    const rootSelector = theme?.rootSelector;
    const cssVariables = ensurePlainObject(theme?.cssVariables);

    if (!rootSelector || Object.keys(cssVariables).length === 0) {
      return {};
    }

    const bindings = getModeBindings(cssVariables);
    const root = {};
    const dark = {};
    const light = {};
    for (const [name, value] of Object.entries(cssVariables)) {
      const binding = bindings?.[name];
      if (!binding) {
        root[name] = value;
        continue;
      }
      // Rebind main aliases here: inherited custom properties have already been computed.
      dark[name] = `var(${binding.alias ?? binding.dark})`;
      light[name] = `var(${binding.alias ?? binding.light})`;
    }
    return {
      [rootSelector]: root,
      '[data-color-scheme="dark"]': dark,
      '[data-color-scheme="light"]': light,
    };
  }, []);

  return (
    <Global styles={styles} />
  );
};

CSSVariables.displayName = 'CSSVariables';

export default CSSVariables;
