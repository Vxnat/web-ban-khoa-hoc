import { debounce } from "lodash";
import { useCallback, useEffect, useState } from "react";

export default function useKeywordDebounce(keyword: string) {
  const [keywordDebounced, setKeywordDebounced] = useState("");

  const debouncedSetFavoriteKeyword = useCallback(
    debounce((val: string) => setKeywordDebounced(val), 500),
    []
  );

  useEffect(() => {
    debouncedSetFavoriteKeyword(keyword);
    return () => debouncedSetFavoriteKeyword.cancel();
  }, [keyword]);

  return keywordDebounced;
}
