import Head from 'next/head';
import NextLink from 'next/link';
import { useRouter } from 'next/router';

const marketplacePath = '/getting-started/ai-skill-marketplace/';

const MCP = () => {
  const { basePath } = useRouter();

  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content={`0;url=${basePath}${marketplacePath}`} />
      </Head>
      <p>This page moved to the <NextLink href={marketplacePath}>AI skill marketplace</NextLink>.</p>
    </>
  );
};

export default MCP;
