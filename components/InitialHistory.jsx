import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import api from "@/api/api";
import Icon from "react-native-vector-icons/Feather";

const InitialHistory = ({ onSelect }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [data, setData] = useState([]);

  // Fetch search history
  const fetchInitialHistory = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.get("/search/me/search-history");
      setData(res.data);
    } catch (err) {
      console.warn("fetchInitialHistory error:", err?.response || err);
      setMessage(err?.response?.data?.message || "Failed to load history.");
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteHistoryItem = async (id) => {
    try {
      await api.delete(`/search/search-history/${id}`);
      setData((prev) => prev.filter((i) => i._id !== id));
    } catch (err) {
      console.warn("Delete error:", err);
    }
  };

  // Load on mount
  useEffect(() => {
    fetchInitialHistory();
  }, [fetchInitialHistory]);

  // Delete all history
  const clearAllHistory = async () => {
    Alert.alert(
      "Clear All History",
      "Are you sure you want to delete all search history?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete All",
          style: "destructive",
          onPress: async () => {
            try {
              await api.delete("/search/search-history");
              setData([]);
            } catch (err) {
              console.warn("clearAllHistory error:", err?.response || err);
              Alert.alert("Error", "Failed to clear all history.");
            }
          },
        },
      ]
    );
  };

  return (
    <View style={{ marginTop: 24 }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700", fontSize: 18 }}>
          History
        </Text>

        {data.length > 0 && (
          <TouchableOpacity onPress={clearAllHistory}>
            <Text style={{ color: "#999", fontSize: 14 }}>Clear all</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Loading */}
      {loading && (
        <ActivityIndicator
          size="small"
          color="#fff"
          style={{ marginTop: 12 }}
        />
      )}

      {/* Error */}
      {message ? (
        <Text style={{ color: "red", marginTop: 12 }}>{message}</Text>
      ) : null}

      {/* Empty */}
      {!loading && data.length === 0 && (
        <Text style={{ color: "#888", marginTop: 12 }}>No history yet.</Text>
      )}

      {/* History List */}
      <View>
        {data.map((item, idx) => (
          <View
            key={item._id || idx}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 8,
            }}
          >
            <TouchableOpacity
              onPress={() => onSelect && onSelect(item.value)}
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              <Icon
                name="clock"
                size={20}
                color="#797979"
                style={{ marginRight: 12 }}
              />
              <Text style={{ color: "#fff", fontSize: 16 }}>#{item.value}</Text>
            </TouchableOpacity>

            {/* delete one item UI – waiting for backend delete route */}
            <TouchableOpacity onPress={() => deleteHistoryItem(item._id)}>
              <Icon name="x" size={20} color="#797979" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

export default InitialHistory;
