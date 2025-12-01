import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Keyboard,
  Platform,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import debounce from "lodash.debounce";
import api from "@/api/api";
import SavedCard from "@/components/SavedCard";
import InitialHistory from "@/components/InitialHistory";

const Suggestions = [
  { title: "kids videos" },
  { title: "haj in islam" },
  { title: "tafseer" },
  { title: "islam" },
  { title: "uae" },
  { title: "salat" },
  { title: "pets" },
  { title: "dua" },
  { title: "seerah" },
];

const Search = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const saveSearchHistory = useCallback(async (value) => {
    if (!value) return; // do nothing if empty

    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/search/search-history", { value });
      console.log("Saved search:", res.data.search);
      setMessage("Search saved successfully!");
      return res.data.search; // optional, in case you need the saved object
    } catch (err) {
      console.warn("saveSearchHistory error:", err?.response || err);
      setMessage(err?.response?.data?.message || "Failed to save search.");
    } finally {
      setLoading(false);
    }
  }, []);

  const inputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const [history, setHistory] = useState([]);

  // Autofocus input
  useEffect(() => {
    const t = setTimeout(
      () => inputRef.current?.focus?.(),
      Platform.OS === "android" ? 300 : 150
    );
    return () => clearTimeout(t);
  }, []);

  // Network search function
  const performSearch = useCallback(async (text) => {
    const q = String(text || "").trim();
    if (!q) {
      setResults([]);
      setMessage("");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      const res = await api.get(`/posts/search?query=${encodeURIComponent(q)}`);
      const posts = res.data?.posts || [];
      setResults(posts);
      if (posts.length === 0) setMessage("No results found");
    } catch (err) {
      console.warn("search error:", err);
      setMessage("Search failed. Try again");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced wrapper
  const debouncedSearch = useMemo(
    () => debounce(performSearch, 450),
    [performSearch]
  );

  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, [debouncedSearch]);

  // Handle typing
  const handleChange = (text) => {
    setQuery(text);
    if (!String(text || "").trim()) {
      debouncedSearch.cancel();
      setResults([]);
      setMessage("");
      return;
    }
    debouncedSearch(text);
  };

  // Submit from keyboard (immediate)
  const handleSubmit = async () => {
    debouncedSearch.cancel();
    await performSearch(query);
    Keyboard.dismiss();
    if (query.trim()) {
      setHistory((h) => {
        const next = [
          { value: query.trim() },
          ...h.filter((i) => i.value !== query.trim()),
        ];
        return next.slice(0, 12);
      });
    }
  };

  // Suggestion tap -> immediate search
  const onPressSuggestion = (text) => {
    setQuery(text);
    debouncedSearch.cancel();
    performSearch(text);
    inputRef.current?.blur?.();
  };

  // Clear input
  const clearInput = () => {
    debouncedSearch.cancel();
    setQuery("");
    setResults([]);
    setMessage("");
    inputRef.current?.focus?.();
  };

  // Key FlatList props to improve scrolling
  const flatListProps = {
    keyboardShouldPersistTaps: "handled",
    keyboardDismissMode: "on-drag", // dismiss keyboard wehn dragging tye list
    initialNumToRender: 8,
    windowSize: 7,
    removeClippedSubviews: true,
    showsVerticalScrollIndicator: true,
    // Add empty component or footer as needed
  };

  const renderResult = ({ item }) => (
    <SavedCard postId={item._id} image={item.poster} title={item.title} />
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#000",
        paddingHorizontal: 16,
        paddingTop: 16,
      }}
    >
      {/* Input row */}
      <View
        style={{
          height: 50,
          flexDirection: "row",
          alignItems: "center",
          borderRadius: 8,
          paddingHorizontal: 12,
          backgroundColor: "#222",
        }}
      >
        <Icon name="search" size={20} color="#797979" />
        <TextInput
          ref={inputRef}
          value={query}
          onChangeText={handleChange}
          onSubmitEditing={async (e) => {
            const text = e.nativeEvent.text;
            await saveSearchHistory(text);
            await handleSubmit();
          }}
          returnKeyType="search"
          placeholder="Search..."
          placeholderTextColor="#888"
          style={{ flex: 1, marginLeft: 8, color: "#fff", fontWeight: "600" }}
          blurOnSubmit={false}
        />
        {query.length > 0 ? (
          <TouchableOpacity onPress={clearInput} style={{ padding: 6 }}>
            <Icon name="x" size={18} color="#999" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Loading indicator */}
      {loading && (
        <View style={{ marginTop: 12, alignItems: "center" }}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      {/* If there is a query -> show results grid */}
      {String(query || "").trim() !== "" ? (
        <FlatList
          {...flatListProps}
          data={results}
          renderItem={renderResult}
          keyExtractor={(item) => item._id}
          numColumns={2}
          contentContainerStyle={{
            paddingTop: 16,
            paddingBottom: 80,
            paddingHorizontal: 2,
          }}
          columnWrapperStyle={{
            justifyContent: "space-between",
            paddingHorizontal: 2,
          }}
          ListEmptyComponent={
            !loading && (
              <View style={{ marginTop: 30, alignItems: "center" }}>
                <Text style={{ color: "#999" }}>
                  {message || "No results found"}
                </Text>
              </View>
            )
          }
        />
      ) : (
        // Suggestions & History when no query (use ScrollView to allow vertical scroll)
        <ScrollView
          style={{ marginTop: 16 }}
          contentContainerStyle={{ paddingBottom: 120 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Suggestions */}
          <View>
            <Text
              style={{
                color: "#fff",
                fontWeight: "700",
                fontSize: 18,
                marginBottom: 12,
              }}
            >
              Suggestions
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {Suggestions.map((s, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => onPressSuggestion(s.title)}
                  style={{
                    paddingHorizontal: 16,
                    height: 36,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "rgba(255,190,70,0.54)",
                    borderRadius: 999,
                    marginRight: 8,
                    marginBottom: 8,
                  }}
                >
                  <Text style={{ color: "#fff", fontWeight: "600" }}>
                    {s.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* History */}
          <InitialHistory onSelect={(value) => setQuery(value)} />
        </ScrollView>
      )}
    </View>
  );
};

export default Search;
