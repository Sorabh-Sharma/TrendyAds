import { SearchRepository } from './search.repository';

const searchRepository = new SearchRepository();

export class SearchService {
  async performSearch(params: any) {
    const { q, type, status, tags } = params;
    
    // Parse tags array if passed as comma separated string
    const parsedTags = typeof tags === 'string' ? tags.split(',').map((t: string) => t.trim()) : tags;

    return searchRepository.searchAdvertisements({
      query: q as string,
      type: type as string,
      status: status as string, // Might require authorization block on controller level if looking at non-active
      tags: parsedTags as string[],
    });
  }
}
