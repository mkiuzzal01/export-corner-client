/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useDiscount } from "@/lib/hooks/useDiscount";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import Image from "next/image";
import AppLink from "../AppLink";
import { ShoppingCartIcon } from "lucide-react";

export type TProduct = {
  slug: string | any;
  name: string;
  image?: any;
  price: number | string;
  discount: number | string;
};

type ProductCardProps = {
  viewLink?: string;
  product: TProduct;
};

const ProductCard1: React.FC<ProductCardProps> = ({ viewLink, product }) => {
  const { originalPrice, finalPrice, discountAmount, isDiscounted } =
    useDiscount(product.price, product.discount);

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 4,
        overflow: "hidden",
        position: "relative",
        backgroundColor: "var(--color-brand-background)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: { md: "translateY(-4px)" }, // only hover effect on md+
          boxShadow: { md: "0 8px 20px rgba(0, 0, 0, 0.35)" },
        },
      }}
    >
      <Box className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product?.image}
          alt={product?.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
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
            {Number(product?.discount) < 100
              ? `-${product?.discount}%`
              : `Save ৳${discountAmount.toLocaleString()}`}
          </Box>
        )}

        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
            p: { xs: 1.5, md: 2 },
          }}
        >
          <AppLink href={viewLink || ""}>
            <Typography
              sx={{
                color: "var(--color-brand-heading)",
                fontSize: { xs: "10px", md: "16px" },
                fontWeight: "bold",
                textTransform: "uppercase",
                ":hover": { color: "orange" },
                mb: { xs: 0.5, md: 1 },
                lineHeight: 1.3,
              }}
            >
              {product?.name}
            </Typography>
          </AppLink>

          {/* Price display */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ flexWrap: "wrap" }}
          >
            {isDiscounted && (
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "line-through",
                  fontSize: { xs: "10px", md: "14px" },
                }}
              >
                ৳{originalPrice.toLocaleString()}
              </Typography>
            )}
            <Typography
              fontWeight="bold"
              sx={{
                color: "var(--color-brand-heading)",
                fontSize: { xs: "10px", md: "16px" },
              }}
            >
              ৳ {finalPrice.toLocaleString()}
            </Typography>
          </Stack>

          {/* Buttons */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            spacing={1}
            mt={{ xs: 1.2, md: 2 }}
          >
            <Box width={"100%"}>
              <AppLink href={`/check-out/${product?.slug || ""}`}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<ShoppingCartIcon size={18} />}
                  sx={{
                    fontSize: { xs: "10px", md: "14px" },
                    color: "white",
                    borderColor: "rgba(255,255,255,0.5)",
                    backdropFilter: "blur(4px)",
                    fontWeight: 600,
                    "&:hover": {
                      borderColor: "white",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  Buy Now
                </Button>
              </AppLink>
            </Box>

            <Box width={"100%"}>
              <AppLink href={viewLink || ""}>
                <Button
                  fullWidth
                  variant="contained"
                  className="btn-primary"
                  sx={{
                    whiteSpace: "nowrap",
                    color: "white",
                    fontWeight: 600,
                    fontSize: { xs: "10px", md: "14px" },
                  }}
                >
                  View
                </Button>
              </AppLink>
            </Box>
          </Stack>
        </Box>
      </Box>
    </Card>
  );
};

export default ProductCard1;
