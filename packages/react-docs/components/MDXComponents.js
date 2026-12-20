import {
  Box,
  Code,
  Highlight,
  Image,
  Link,
  useColorStyle,
} from '@tonic-ui/react';
import { ensureString } from 'ensure-type';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { isValidElement } from 'react';
import { routes } from '../config/sidebar-routes';
import CodeBlock from './CodeBlock';
import { useSearchQuery } from './SearchQueryProvider';

/**
 * Highlights the words of the active search query inside text elements, so a
 * search result keeps its keywords visible on the target page.
 */
const withHighlight = (Component) => {
  const ComponentWithHighlight = ({ children, ...props }) => {
    const { query } = useSearchQuery();

    return (
      <Component {...props}>
        {query
          ? (
              <Highlight
                as="span"
                query={query}
                variant="highlight"
              >
                {children}
              </Highlight>
            )
          : children}
      </Component>
    );
  };

  return ComponentWithHighlight;
};

const ParagraphComponent = props => (
  <Box
    my="2x"
    fontSize="md"
    lineHeight="lg"
    {...props}
  />
);

const guideLinks = new Map();
for (const { guide, path } of routes.find(section => section.title === 'Component API').routes) {
  if (guide) {
    guideLinks.set(guide, guideLinks.has(guide) ? '#api' : `/${path}`);
  }
}

guideLinks.set('icons/svg-icon', guideLinks.get('components/svg-icon'));

const H1Component = props => {
  const { pathname } = useRouter();
  const guide = pathname.slice(1);
  const api = guide === 'components/date-pickers' ? '#api' : guideLinks.get(guide);
  const [colorStyle] = useColorStyle();

  const heading = (
    <Box
      as="h1"
      mt="8x"
      mb="2x"
      pb="2x"
      borderBottomStyle="solid"
      borderBottomWidth="1q"
      borderBottomColor={colorStyle.divider}
      color={colorStyle.color.primary}
      fontSize="3xl"
      fontWeight="semibold"
      lineHeight="3xl"
      scrollMarginBlock="14x"
      {...props}
    />
  );

  if (!api) {
    return heading;
  }

  return (
    <Box sx={{ position: 'relative', '& h1': { paddingRight: '80px' } }}>
      {heading}
      <NextLink href={api} legacyBehavior passHref>
        <Box
          as="a"
          sx={{
            position: 'absolute',
            right: 0,
            top: 0,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1x',
            px: '2x',
            py: '1x',
            border: '1px solid',
            borderColor: 'border.subtle',
            borderRadius: '999px',
            color: colorStyle.color.primary,
            fontSize: 'sm',
            textDecoration: 'none',
            _hover: { backgroundColor: colorStyle.background.highlighted },
          }}
        >
          <Box as="span" aria-hidden="true">{'</>'}</Box>
          API
        </Box>
      </NextLink>
    </Box>
  );
};

const H2Component = props => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      as="h2"
      mt="8x"
      mb="2x"
      color={colorStyle.color.primary}
      fontSize="2xl"
      fontWeight="semibold"
      lineHeight="2xl"
      scrollMarginBlock="14x"
      {...props}
    />
  );
};

const H3Component = props => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      as="h3"
      mt="8x"
      mb="2x"
      color={colorStyle.color.primary}
      fontSize="xl"
      fontWeight="semibold"
      lineHeight="xl"
      scrollMarginBlock="14x"
      {...props}
    />
  );
};

const H4Component = props => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      as="h4"
      mt="8x"
      mb="2x"
      color={colorStyle.color.primary}
      fontSize="lg"
      fontWeight="semibold"
      lineHeight="lg"
      scrollMarginBlock="14x"
      {...props}
    />
  );
};

const H5Component = props => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      as="h5"
      mt="8x"
      mb="2x"
      color={colorStyle.color.primary}
      fontSize="md"
      fontWeight="semibold"
      lineHeight="md"
      scrollMarginBlock="14x"
      {...props}
    />
  );
};

const H6Component = props => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      as="h6"
      mt="8x"
      mb="2x"
      color={colorStyle.color.primary}
      fontSize="sm"
      fontWeight="semibold"
      lineHeight="sm"
      scrollMarginBlock="14x"
      {...props}
    />
  );
};

const BlockquoteComponent = props => {
  const [colorStyle] = useColorStyle();
  const backgroundColor = 'background.highest';

  return (
    <Box
      as="blockquote"
      fontSize="md"
      lineHeight="lg"
      backgroundColor={backgroundColor}
      borderLeft={4}
      borderLeftColor="border.secondary"
      boxShadow={colorStyle.shadow.thin}
      color={colorStyle.color.primary}
      mx={0}
      mb="4x"
      px="4x"
      py="3x"
      sx={{
        // The "ParagraphComponent" was changed to "div" instead of "p"
        '> div': {
          marginBottom: 0,
        },
      }}
      {...props}
    />
  );
};

const UnorderedListComponent = props => (
  <Box
    as="ul"
    fontSize="md"
    lineHeight="lg"
    mt={0}
    mb="4x"
    pl="6x"
    {...props}
  />
);

const OrderedListComponent = props => (
  <Box
    as="ol"
    fontSize="md"
    lineHeight="lg"
    mt={0}
    mb="4x"
    pl="6x"
    {...props}
  />
);

const ListItemComponent = props => (
  <Box
    as="li"
    mt="1x"
    mb="2x"
    {...props}
  />
);

const TableComponent = props => (
  <Box
    as="table"
    mt={0}
    mb="4x"
    fontSize="md"
    lineHeight="lg"
    borderCollapse="collapse"
    borderSpacing={0}
    width="100%"
    {...props}
  />
);

const THeadComponent = props => (
  <Box
    as="thead"
    verticalAlign="middle"
    borderColor="inherit"
    {...props}
  />
);

const TBodyComponent = props => (
  <Box
    as="tbody"
    verticalAlign="middle"
    borderColor="inherit"
    {...props}
  />
);

const TRComponent = props => (
  <Box
    as="tr"
    {...props}
  />
);

const THComponent = ({ align, ...props }) => {
  return (
    <Box
      as="th"
      px="3x"
      py="2x"
      fontWeight="semibold"
      whiteSpace="nowrap"
      borderStyle="solid"
      borderWidth="1q"
      borderBottom={2}
      borderColor="border.tertiary"
      textAlign={align}
      {...props}
    />
  );
};

const TDComponent = ({ align, ...props }) => {
  return (
    <Box
      as="td"
      px="3x"
      py="2x"
      borderStyle="solid"
      borderWidth="1q"
      borderColor="border.tertiary"
      textAlign={align}
      {...props}
    />
  );
};

const PreComponent = ({ children, ...rest }) => {
  const code = isValidElement(children)
    ? ensureString(children?.props?.children)
    : ensureString(children);
  const language = isValidElement(children)
    ? ensureString(children.props.className).replace(/language-/, '')
    : '';

  return (
    <CodeBlock code={code} language={language} />
  );
};

const CodeComponent = props => (
  <Code
    sx={{ 'h1 &, h2 &, h3 &, h4 &, h5 &, h6 &': { fontSize: 'inherit' } }}
    {...props}
  />
);

const HRComponent = props => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      as="hr"
      border={0}
      borderTopStyle="solid"
      borderTopWidth="1q"
      borderColor={colorStyle.divider}
      my="4x"
      {...props}
    />
  );
};

const AnchorComponent = props => (
  <Link as="a" {...props} />
);

const ImageComponent = props => (
  <Image
    maxWidth="100%"
    alt="image-description"
    maxHeight="100%"
    {...props}
  />
);

/**
 * https://mdxjs.com/getting-started#table-of-components
 */
const MDXComponents = {
  p: withHighlight(ParagraphComponent),
  h1: withHighlight(H1Component),
  h2: withHighlight(H2Component),
  h3: withHighlight(H3Component),
  h4: withHighlight(H4Component),
  h5: withHighlight(H5Component),
  h6: withHighlight(H6Component),
  blockquote: withHighlight(BlockquoteComponent),
  ul: UnorderedListComponent,
  ol: OrderedListComponent,
  li: withHighlight(ListItemComponent),
  table: TableComponent,
  thead: THeadComponent,
  tbody: TBodyComponent,
  tr: TRComponent,
  th: withHighlight(THComponent),
  td: withHighlight(TDComponent),
  pre: PreComponent,
  code: CodeComponent,
  hr: HRComponent,
  a: AnchorComponent,
  img: ImageComponent,
};

export default MDXComponents;
