import { Container, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { useProductStore } from '../store/product'
import { useEffect } from 'react'
import { ProductCard } from '../components/ProductCard'

export const HomePage = () => {
  const { fetchProducts, products } = useProductStore()

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])


  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={8}>
        <Text
          fontSize={"30"}
          fontWeight={"bold"}
          bgGradient="linear(to-l, cyan.400, blue.500)"
          bgClip={"text"}
          textAlign="center"
        >
          Current Products
        </Text>

        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
            lg: 3,
          }}
          spacing={10}
          w={"full"}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} >
              <Link to={`/product/${product.id}`} key={product.id}>
                <Text>{product.name}</Text>
              </Link>
            </ProductCard>
          ))}
        </SimpleGrid>

        {
          products.length === 0 &&
          <Text
            fontSize={"xl"}
            fontWeight={"bold"}
            color={"gray.500"}
            textAlign="center"
          >
            No Products found
            <Link to={"/create"}>
              <Text as={"span"} color={"blue.500"}
                _hover={{ textDecoration: "underline" }}
              >Create a Product</Text>
            </Link>
          </Text>
        }


      </VStack>
    </Container>
  )
}
