/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { Box, Button, Card, Rating, Stack, Typography } from "@mui/material";
import { ShoppingCart, Heart } from "lucide-react";
import Image from "next/image";
import AppLink from "../AppLink";
import { useDiscount } from "@/lib/hooks/useDiscount";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useToast } from "../tost-alert/ToastProvider";
import { addToWishlist, removeFromWishlist } from "@/redux/slice/wishlistSlice";

export type TProduct = {
  id: string;
  slug: string | any;
  name: string;
  image: any;
  price: number | string;
  discount: number | string;
  rating?: number;
  showWishlist?: boolean;
};

type ProductCardProps = {
  viewLink?: string;
  product: TProduct;
};

const ProductCard2: React.FC<ProductCardProps> = ({
  viewLink = "",
  product,
}) => {
  const {
    id,
    name,
    image,
    price,
    discount,
    slug,
    rating,
    showWishlist = true,
  } = product;

  const { originalPrice, finalPrice, discountAmount, isDiscounted } =
    useDiscount(price, discount);

  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item._id === id);
  const { showToast } = useToast();

  const handleAddToWishlist = () => {
    if (!id) return;
    if (isWishlisted) {
      dispatch(removeFromWishlist(id));
      showToast({ message: "Removed from wishlist", type: "warning" });
    } else {
      dispatch(addToWishlist({ _id: id }));
      showToast({
        message: "Added to wishlist successfully!",
        type: "success",
      });
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 4,
        overflow: "hidden",
        backgroundColor: "var(--color-brand-background)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        transition: "transform 0.3s ease",
        "&:hover": { transform: { md: "translateY(-4px)" } },
      }}
      elevation={6}
      aria-label={`Product card for ${name}`}
    >
      <Box className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 hover:scale-110"
          sizes="(max-width: 600px) 100vw, 33vw"
          draggable={false}
        />

        {/* Discount badge */}
        {isDiscounted && (
          <Box
            sx={{
              position: "absolute",
              top: { xs: 8, md: 12 },
              left: { xs: 8, md: 12 },
              background: "linear-gradient(45deg, #ef4444, #f97316)",
              color: "white",
              fontWeight: "bold",
              px: { xs: 0.5, md: 1.5 },
              py: { xs: 0.3, md: 0.5 },
              borderRadius: 1,
              fontSize: { xs: "0.7rem", md: "0.85rem" },
              boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            }}
          >
            {Number(discount) < 100
              ? `-${discount}%`
              : `Save ৳${discountAmount.toLocaleString()}`}
          </Box>
        )}

        {/* Glass overlay */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(6px)",
            px: { xs: 1, md: 3 },
            py: { xs: 1, md: 3 },
            display: "flex",
            flexDirection: "column",
            gap: 1,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }}
        >
          <AppLink href={viewLink} aria-label={`View details of ${name}`}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              noWrap
              sx={{
                color: "text.primary",
                fontSize: { xs: 10, md: 16 },
                textTransform: "uppercase",
                "&:hover": { color: "orange" },
                mb: 0.5,
              }}
              title={name}
            >
              {name}
            </Typography>
          </AppLink>

          {rating && (
            <Rating
              size="small"
              name="product-rating"
              value={rating}
              precision={0.5}
              readOnly
              sx={{ color: "var(--color-brand-primary)" }}
              aria-label={`Rating: ${rating} out of 5`}
            />
          )}

          <Stack direction="row" spacing={1} alignItems="center">
            {isDiscounted && (
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "line-through",
                  fontSize: { xs: 10, md: 14 },
                }}
              >
                ৳{originalPrice.toLocaleString()}
              </Typography>
            )}
            <Typography
              fontWeight="bold"
              color="error.main"
              sx={{ fontSize: { xs: 10, md: 18 } }}
            >
              ৳ {finalPrice.toLocaleString()}
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            mt={{ xs: 1, md: 2 }}
            alignItems="center"
          >
            <Box width="100%">
              <AppLink href={`/check-out/${slug}`}>
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<ShoppingCart size={18} />}
                  sx={{
                    fontWeight: 600,
                    bgcolor: "var(--color-brand-primary)",
                    color: "white",
                    fontSize: { xs: 10, md: 12 },
                    boxShadow: "0 2px 12px rgb(255 107 107 / 0.4)",
                    "&:hover": {
                      bgcolor: "var(--color-brand-secondary)",
                      boxShadow: "0 4px 20px rgb(255 107 107 / 0.6)",
                    },
                  }}
                >
                  Buy Now
                </Button>
              </AppLink>
            </Box>

            {showWishlist && (
              <Box width="100%">
                <Button
                  fullWidth
                  variant={isWishlisted ? "contained" : "outlined"}
                  onClick={handleAddToWishlist}
                  disabled={!id}
                  sx={{
                    borderWidth: 2,
                    fontSize: { xs: 10, md: 12 },
                    color: isWishlisted
                      ? "white"
                      : "var(--color-brand-secondary)",
                    borderColor: "var(--color-brand-secondary)",
                    bgcolor: isWishlisted
                      ? "var(--color-brand-secondary)"
                      : "transparent",
                    "&:hover": {
                      bgcolor: "var(--color-brand-secondary)",
                      color: "white",
                    },
                  }}
                >
                  <Heart size={18} />
                </Button>
              </Box>
            )}
          </Stack>
        </Box>
      </Box>
    </Card>
  );
};

export default ProductCard2;
