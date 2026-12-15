import { Breadcrumbs } from '@/components/ui/breadcrumbs'

export default () => {
  const product = {
    name: 'Product Name',
    slug: 'product-name',
  }
  return (
    <Breadcrumbs>
      <Breadcrumbs.Item href='#'>/</Breadcrumbs.Item>
      <Breadcrumbs.Item href='#products'>Products</Breadcrumbs.Item>
      <Breadcrumbs.Item href={`#products/${product.slug}#${product.slug}#details`}>{product.name}</Breadcrumbs.Item>
      <Breadcrumbs.Item>Details</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}
