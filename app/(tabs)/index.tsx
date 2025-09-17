import { Text, View } from "react-native";

const data = {
  "users": [
    {
      "id": 1,
      "name": "Aditya Jain",
      "email": "aditya@example.com",
      "age": 24,
      "isActive": true
    },
    {
      "id": 2,
      "name": "Priya Sharma",
      "email": "priya@example.com",
      "age": 28,
      "isActive": false
    },
    {
      "id": 3,
      "name": "Rahul Mehta",
      "email": "rahul@example.com",
      "age": 30,
      "isActive": true
    }
  ],
  "products": [
    {
      "id": 101,
      "name": "Wireless Headphones",
      "price": 2999,
      "inStock": true
    },
    {
      "id": 102,
      "name": "Smart Watch",
      "price": 4999,
      "inStock": false
    },
    {
      "id": 103,
      "name": "Bluetooth Speaker",
      "price": 1999,
      "inStock": true
    }
  ]
}

const Home = () => {

    

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-lg font-bold text-gray-800">Home Screen</Text>
      <View>
        {data.users.map((user) => (
          <View key={user.id} className="p-4 m-2 border border-gray-300 rounded-lg bg-gray-50">
            <Text className="text-md font-semibold text-gray-900">Name: {user.name}</Text>
            <Text className="text-sm text-gray-600">Email: {user.email}</Text>
            <Text className="text-sm text-gray-600">Age: {user.age}</Text>
            <Text className="text-sm text-gray-600">Status: {user.isActive ? "Active" : "Inactive"}</Text>
          </View>
        ))}
      </View>

      <View>
        {data.products.map((product) => (
          <View key={product.id} className="p-4 m-2 border border-gray-300 rounded-lg bg-gray-50">
            <Text className="text-md font-semibold text-gray-900">Product: {product.name}</Text>
            <Text className="text-sm text-gray-600">Price: ₹{product.price}</Text>
            <Text className="text-sm text-gray-600">Status: {product.inStock ? "In Stock" : "Out of Stock"}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Home;