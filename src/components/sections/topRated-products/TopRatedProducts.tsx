/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Box, Typography } from "@mui/material";
import SectionHeader from "@/components/shared/SectionHeader";
import { SwiperSlide } from "swiper/react";
import ReusableCarousel, {
  CarouselRef,
} from "@/components/shared/ReusableCarousel";
import { useRef } from "react";
import CarouselArrows from "@/components/shared/CarouselArrows";
import ProductCard2 from "@/utils/cards/ProductCard2";
import { TProduct } from "@/Types/ProductType";
import Loader from "@/utils/Loader";
import { useAllProductByKeyWordQuery } from "@/redux/features/product/product.Api";

const TopRatedProducts = () => {
  const carouselRef = useRef<CarouselRef>(null);
  const { data, isLoading } = useAllProductByKeyWordQuery({
    queryParams: {},
    headerParams: {
      params: { totalRating: { $gte: 1 } },
      activity: "market-launch",
    },
  });
  const topRatedProducts: TProduct[] = data?.data?.result || [];

  // console.log(topRatedProducts);

  if (isLoading) return <Loader />;

  return (
    <Box className="bg-gray-50 py-16">
      <Box className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Top Rated"
          subTitle="Best Sellers"
          description="Explore our highest rated and most popular products chosen by our customers."
          alignment="center"
        />

        {topRatedProducts.length > 0 ? (
          <>
            <CarouselArrows
              onPrev={() => carouselRef.current?.slidePrev?.()}
              onNext={() => carouselRef.current?.slideNext?.()}
            />

            <ReusableCarousel
              ref={carouselRef}
              autoplay
              effect="slide"
              loop
              pauseOnMouseEnter
              spaceBetween={24}
              speed={1000}
              autoplayDelay={2000}
              breakpoints={{
                320: { slidesPerView: 2 },
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 5 },
              }}
            >
              {topRatedProducts.map((product: any) => (
                <SwiperSlide key={product?._id}>
                  <ProductCard2
                    viewLink={`/${product?.categories?.mainCategory?.name}/${product?.slug}`}
                    product={{
                      id: product?._id,
                      slug: product?.slug,
                      name: product?.title,
                      image: product?.productImage?.photo?.url,
                      price: product?.price,
                      discount: product?.discount,
                      rating: product?.totalRating,
                      showWishlist: false,
                    }}
                  />
                </SwiperSlide>
              ))}
            </ReusableCarousel>
          </>
        ) : (
          <Box className="text-center py-12">
            <Typography className="text-gray-500 text-lg font-medium">
              No top-rated products available at the moment.
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default TopRatedProducts;
