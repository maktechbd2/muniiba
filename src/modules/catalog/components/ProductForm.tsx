"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { FormField } from "@/shared/forms";
import { Button, Select } from "@/shared/ui";
import { fromPaisa, toPaisa } from "@/shared/utils/money";
import { slugify } from "../rules";
import type { Category, Product, ProductUpsertInput } from "../types";

const productFormSchema = z
  .object({
    name: z.string().trim().min(2, "Product name must be at least 2 characters"),
    slug: z
      .string()
      .trim()
      .min(2, "Slug is required")
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens"),
    categorySlug: z.string().trim().min(1, "Select a category"),
    sku: z.string().trim().min(2, "SKU is required"),
    priceBdt: z.number().min(0, "Price cannot be negative"),
    compareAtPriceBdt: z.number().min(0).nullable(),
    stock: z.number().int().min(0, "Stock must be 0 or greater"),
    shortDescription: z.string().trim().max(300),
    description: z.string().trim(),
  })
  .refine(
    (val) =>
      val.compareAtPriceBdt === null || val.compareAtPriceBdt >= val.priceBdt,
    {
      message: "Compare-at price must be greater than or equal to selling price",
      path: ["compareAtPriceBdt"],
    }
  );

type ProductFormValues = z.infer<typeof productFormSchema>;

export interface ProductFormProps {
  initialProduct?: Product;
  categories?: readonly Category[];
  isSubmitting?: boolean;
  onSubmit: (input: ProductUpsertInput) => Promise<void> | void;
}

export function ProductForm({
  initialProduct,
  categories = [],
  isSubmitting = false,
  onSubmit,
}: ProductFormProps) {
  const defaultVariant = initialProduct?.variants[0];

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: initialProduct?.name ?? "",
      slug: initialProduct?.slug ?? "",
      categorySlug: initialProduct?.categorySlug ?? categories[0]?.slug ?? "",
      sku: defaultVariant?.sku ?? "",
      priceBdt: initialProduct ? fromPaisa(initialProduct.pricePaisa) : 0,
      compareAtPriceBdt: initialProduct?.compareAtPricePaisa
        ? fromPaisa(initialProduct.compareAtPricePaisa)
        : null,
      stock: defaultVariant?.stock ?? 0,
      shortDescription: initialProduct?.shortDescription ?? "",
      description: initialProduct?.description ?? "",
    },
  });
  const categorySlug = useWatch({ control, name: "categorySlug" });

  async function handleFormSubmit(values: ProductFormValues) {
    await onSubmit({
      name: values.name,
      slug: values.slug,
      categorySlug: values.categorySlug,
      sku: values.sku,
      pricePaisa: toPaisa(values.priceBdt),
      compareAtPricePaisa:
        values.compareAtPriceBdt !== null
          ? toPaisa(values.compareAtPriceBdt)
          : null,
      stock: values.stock,
      shortDescription: values.shortDescription,
      description: values.description,
      images: initialProduct?.images ?? [],
    });
  }

  const inputClass =
    "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/50";

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="flex max-w-2xl flex-col gap-5 rounded-xl border border-border bg-card p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="product-name"
          label="Product Name"
          required
          error={errors.name?.message}
        >
          <input
            id="product-name"
            className={inputClass}
            {...register("name", {
              onBlur: () => {
                if (!getValues("slug")) {
                  setValue("slug", slugify(getValues("name")), {
                    shouldValidate: true,
                  });
                }
              },
            })}
          />
        </FormField>

        <FormField
          id="product-slug"
          label="URL Slug"
          required
          error={errors.slug?.message}
        >
          <input id="product-slug" className={inputClass} {...register("slug")} />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="product-category"
          label="Category"
          required
          error={errors.categorySlug?.message}
        >
          {categories.length > 0 ? (
            <Select
              id="product-category"
              name="categorySlug"
              value={categorySlug}
              placeholder="Select category"
              options={categories.map((cat) => ({
                value: cat.slug,
                label: cat.name,
              }))}
              onValueChange={(value) =>
                setValue("categorySlug", value, { shouldValidate: true })
              }
              className={`${inputClass} cursor-pointer`}
            />
          ) : (
            <input
              id="product-category"
              placeholder="e.g. mens-panjabi"
              className={inputClass}
              {...register("categorySlug")}
            />
          )}
        </FormField>

        <FormField
          id="product-sku"
          label="SKU"
          required
          error={errors.sku?.message}
        >
          <input
            id="product-sku"
            placeholder="e.g. MNB-PNJ-001"
            className={inputClass}
            {...register("sku")}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <FormField
          id="product-price"
          label="Selling Price (BDT)"
          required
          error={errors.priceBdt?.message}
        >
          <input
            id="product-price"
            type="number"
            step="0.01"
            min={0}
            className={inputClass}
            {...register("priceBdt", { valueAsNumber: true })}
          />
        </FormField>

        <FormField
          id="product-compare-price"
          label="Compare-at Price (BDT)"
          error={errors.compareAtPriceBdt?.message}
        >
          <input
            id="product-compare-price"
            type="number"
            step="0.01"
            min={0}
            className={inputClass}
            {...register("compareAtPriceBdt", {
              setValueAs: (v: string) => (v === "" ? null : Number(v)),
            })}
          />
        </FormField>

        <FormField
          id="product-stock"
          label="Stock Quantity"
          required
          error={errors.stock?.message}
        >
          <input
            id="product-stock"
            type="number"
            min={0}
            className={inputClass}
            {...register("stock", { valueAsNumber: true })}
          />
        </FormField>
      </div>

      <FormField
        id="product-short-desc"
        label="Short Description"
        error={errors.shortDescription?.message}
      >
        <input
          id="product-short-desc"
          className={inputClass}
          {...register("shortDescription")}
        />
      </FormField>

      <FormField
        id="product-desc"
        label="Full Description"
        error={errors.description?.message}
      >
        <textarea
          id="product-desc"
          rows={4}
          className="w-full rounded-lg border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring/50"
          {...register("description")}
        />
      </FormField>

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : initialProduct
              ? "Update Product"
              : "Create Product"}
        </Button>
      </div>
    </form>
  );
}
