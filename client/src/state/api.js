// src/state/api.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Custom base query (unwraps { data: { data: ... } } → { data: ... })
const customBaseQuery = async (args, api, extraOptions) => {
  const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
  });

  try {
    const result = await baseQuery(args, api, extraOptions);

    // Unwrap nested data: { data: { data: [...] } } → { data: [...] }
    if (result.data && result.data.data !== undefined) {
      result.data = result.data.data;
    }

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      error: { status: "FETCH_ERROR", error: errorMessage },
    };
  }
};

// Create API
export const api = createApi({
  baseQuery: customBaseQuery,
  reducerPath: "api",
  tagTypes: ["Courses", "Users", "UserCourseProgress"],
  endpoints: (build) => ({
    getCourses: build.query({
      query: ({ category } = {}) => ({
        url: "courses",
        params: category ? { category } : {},
      }),
      providesTags: ["Courses"],
    }),

    getCourse: build.query({
      query: (id) => `courses/${id}`,
      providesTags: (result, error, id) => [{ type: "Courses", id }],
    }),
  }),
});

// Export hooks
export const { useGetCoursesQuery, useGetCourseQuery } = api;