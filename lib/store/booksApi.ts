import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Book } from '../types';


export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Book', 'Books'],
  endpoints: (builder) => ({
    getBooks: builder.query<
      { items: Book[]; total: number; page: number; limit: number },
      { q?: string; genre?: string; sort?: string; page?: number; limit?: number }
    >({
      query: (params: { q?: string; genre?: string; sort?: string; page?: number; limit?: number }) => ({
        url: 'books',
        params,
      }),
      providesTags: (result: { items: Book[] } | undefined) =>
        result?.items
          ? [
              ...result.items.map(({ id }: { id: string }) => ({ type: 'Book' as const, id })),
              { type: 'Books', id: 'LIST' },
            ]
          : [{ type: 'Books', id: 'LIST' }],
    }),
    getBook: builder.query<Book, string>({
      query: (id: string) => `books/${id}`,
      providesTags: (result: Book | undefined, error: any, id: string) => [{ type: 'Book', id }],
    }),
  patchBook: builder.mutation<Book, { id: string; favorite: boolean }>({
      query: ({ id, favorite }: { id: string; favorite: boolean }) => ({
        url: `books/${id}`,
        method: 'PATCH',
        body: { favorite },
      }),
      async onQueryStarted(
        { id, favorite }: { id: string; favorite: boolean },
        { dispatch, queryFulfilled }: { dispatch: any; queryFulfilled: any }
      ) {
        // Optimistic update for getBook and getBooks
        const patchResultBook = dispatch(
          booksApi.util.updateQueryData(
            'getBook',
            id,
            (draft: Book | undefined) => {
              if (draft) draft.favorite = favorite;
            }
          )
        );
        // Update all cached getBooks queries getState
        const patchResultsList: any[] = [];
        const state = dispatch((_: any, getState: any) => getState());
        const queries = state.booksApi.queries;
        Object.entries(queries).forEach(([key, entry]: [string, any]) => {
          if (entry?.endpointName === 'getBooks' && entry?.originalArgs) {
            const patchResult = dispatch(
              booksApi.util.updateQueryData(
                'getBooks',
                entry.originalArgs,
                (draft: { items: Book[]; total: number; page: number; limit: number } | undefined) => {
                  if (draft?.items) {
                    const book = draft.items.find((b: Book) => b.id === id);
                    if (book) book.favorite = favorite;
                  }
                }
              )
            );
            patchResultsList.push(patchResult);
          }
        });
        try {
          await queryFulfilled;
        } catch {
          patchResultBook.undo();
          patchResultsList.forEach(pr => pr.undo());
        }
      },
      invalidatesTags: (result: Book | undefined, error: any, { id }: { id: string }) => [
        { type: 'Book', id },
        { type: 'Books', id: 'LIST' },
      ],
    }),
  }),
});

export const { useGetBooksQuery, useGetBookQuery, usePatchBookMutation } = booksApi;


