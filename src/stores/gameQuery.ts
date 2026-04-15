import { defineStore } from 'pinia';

export interface GameQuery {
  genreId?: number;
  platformId?: number;
  sortOrder?: string;
  searchText?: string;
}

export const useGameQueryStore = defineStore('gameQuery', {
  state: (): { gameQuery: GameQuery } => ({
    gameQuery: {},
  }),
  actions: {
    setSearchText(searchText: string) {
      this.gameQuery = { ...this.gameQuery, searchText };
    },
    setGenreId(genreId?: number) {
      this.gameQuery = { ...this.gameQuery, genreId };
    },
    setPlatformId(platformId?: number) {
      this.gameQuery = { ...this.gameQuery, platformId };
    },
    setSortOrder(sortOrder?: string) {
      this.gameQuery = { ...this.gameQuery, sortOrder };
    },
    clearAll() {
      this.gameQuery = {};
    },
  },
});
