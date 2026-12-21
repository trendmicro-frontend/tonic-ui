import { Box, Button, Text, useColorStyle } from '@tonic-ui/react';
import NextLink from 'next/link';
import { useState } from 'react';
import { routes } from '../config/sidebar-routes';

const components = routes.find(section => section.title === 'Components');
const pages = [];
const categories = ['All'];
for (const { heading, title, path } of components.routes) {
  if (heading) {
    categories.push(title[0] + title.slice(1).toLowerCase());
  } else if (path !== 'components') {
    pages.push({ title, path, category: categories[categories.length - 1] });
  }
}
const guideCategories = new Map(pages.map(page => [page.path, page.category]));
const references = routes.find(section => section.title === 'Component API').routes
  .filter(route => route.guide && !route.path.startsWith('component-api/hooks/'))
  .map(({ title, path, guide }) => ({ title, path, category: guideCategories.get(guide) ?? 'Foundations' }));
const apiCategories = [...categories, 'Foundations'];

const ComponentIndex = ({ api = false }) => {
  const [category, setCategory] = useState('All');
  const [colorStyle] = useColorStyle();
  const items = api ? references : pages;
  const visible = category === 'All' ? items : items.filter(item => item.category === category);

  return (
    <Box>
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          role="group"
          aria-label="Category"
          sx={{
            display: 'flex',
            width: 'max-content',
            gap: '1x',
            p: '1x',
            border: '1px solid',
            borderColor: 'border.subtle',
            borderRadius: '10px',
            backgroundColor: colorStyle.background.highlighted,
          }}
        >
          {(api ? apiCategories : categories).map(label => (
            <Button
              key={label}
              aria-pressed={category === label}
              variant="ghost"
              sx={{
                height: '8x',
                px: '3x',
                borderRadius: '6px',
                whiteSpace: 'nowrap',
                color: category === label ? colorStyle.background.primary : colorStyle.color.primary,
                backgroundColor: category === label ? colorStyle.color.primary : 'transparent',
                _hover: {
                  color: category === label ? colorStyle.background.primary : colorStyle.color.primary,
                  backgroundColor: category === label ? colorStyle.color.primary : 'color-mix(in srgb, currentColor 12%, transparent)',
                },
              }}
              onClick={() => setCategory(label)}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Box>
      <Text aria-live="polite" sx={{ my: '4x', color: colorStyle.color.secondary }}>
        {visible.length} {visible.length === 1 ? 'page' : 'pages'}
      </Text>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))', gap: '4x' }}>
        {visible.map(item => (
          <NextLink key={item.path} href={`/${item.path}`} legacyBehavior passHref>
            <Box
              as="a"
              sx={{
                p: '4x',
                border: '1px solid',
                borderColor: 'border.subtle',
                borderRadius: '6px',
                color: colorStyle.color.primary,
                textDecoration: 'none',
                _hover: { backgroundColor: colorStyle.background.highlighted },
              }}
            >
              <Text sx={{ fontWeight: 'semibold' }}>{item.title}</Text>
              <Text sx={{ fontSize: 'sm', color: colorStyle.color.secondary }}>{item.category}</Text>
            </Box>
          </NextLink>
        ))}
      </Box>
    </Box>
  );
};

export default ComponentIndex;
