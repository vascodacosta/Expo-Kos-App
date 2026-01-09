import { View, Text, useEffect, useState } from "react-native";
import { getPublicData } from "../../src/services/apiService";

export default function Info() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getPublicData().then(setData);
  }, []);

  return (
    <View>
      <Text>{JSON.stringify(data)}</Text>
    </View>
  );
}
