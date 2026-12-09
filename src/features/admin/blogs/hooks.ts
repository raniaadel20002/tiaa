"use client";

import { useQuery } from "@tanstack/react-query";

import { useAdminMutation } from "@/src/features/admin/use-admin-mutation";
import {
  createBlog,
  deleteBlog,
  deleteBlogImage,
  deleteSectionImage,
  getBlogById,
  getBlogs,
  updateBlog,
  uploadBlogImage,
  uploadSectionImage,
} from "./api";
import type { BlogFormValues, BlogListParams } from "./types";

const blogsQueryKey = ["admin", "blogs"] as const;

export function useBlogsQuery(params: BlogListParams) {
  return useQuery({
    queryKey: [...blogsQueryKey, params],
    queryFn: () => getBlogs(params),
  });
}

export function useBlogQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...blogsQueryKey, "detail", id],
    queryFn: () => getBlogById(id as number),
  });
}

export function useCreateBlogMutation() {
  return useAdminMutation((values: BlogFormValues) => createBlog(values), {
    queryKey: blogsQueryKey,
    successMessage: "Blog created.",
    errorMessage: "Unable to create blog.",
  });
}

export function useUpdateBlogMutation() {
  return useAdminMutation(
    ({ id, values }: { id: number; values: BlogFormValues }) =>
      updateBlog(id, values),
    {
      queryKey: blogsQueryKey,
      successMessage: "Blog updated.",
      errorMessage: "Unable to update blog.",
    },
  );
}

export function useDeleteBlogMutation() {
  return useAdminMutation((id: number) => deleteBlog(id), {
    queryKey: blogsQueryKey,
    successMessage: "Blog deleted.",
    errorMessage: "Unable to delete blog.",
  });
}

export function useUploadBlogImageMutation() {
  return useAdminMutation(
    ({ blogId, file }: { blogId: number; file: File }) =>
      uploadBlogImage(blogId, file),
    {
      queryKey: blogsQueryKey,
      successMessage: "Blog image uploaded.",
      errorMessage: "Unable to upload blog image.",
    },
  );
}

export function useUploadSectionImageMutation() {
  return useAdminMutation(
    ({
      blogId,
      file,
      sectionId,
    }: {
      blogId: number;
      file: File;
      sectionId: number;
    }) => uploadSectionImage(blogId, sectionId, file),
    {
      queryKey: blogsQueryKey,
      successMessage: "Section image uploaded.",
      errorMessage: "Unable to upload section image.",
    },
  );
}

export function useDeleteBlogImageMutation() {
  return useAdminMutation((blogId: number) => deleteBlogImage(blogId), {
    queryKey: blogsQueryKey,
    successMessage: "Blog image deleted.",
    errorMessage: "Unable to delete blog image.",
  });
}

export function useDeleteSectionImageMutation() {
  return useAdminMutation((sectionId: number) => deleteSectionImage(sectionId), {
    queryKey: blogsQueryKey,
    successMessage: "Section image deleted.",
    errorMessage: "Unable to delete section image.",
  });
}
