import { SearchRepository } from "../repositories/search.repository.js";

export class SearchService {
  constructor(private searchRepo = new SearchRepository()) {}

  async search(query: string, userId: string) {
    return this.searchRepo.search(query, userId);
  }
}
