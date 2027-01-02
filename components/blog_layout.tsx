import Layout from "./layout";

export type BlogLayoutProps = {
  children: React.ReactNode;
};

export default function BlogLayout({ children }: BlogLayoutProps) {
  return <Layout narrow>{children}</Layout>;
}
