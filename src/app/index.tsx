import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* PURPLE HEADER */}
        <View style={styles.header}>

          {/* TOP ROW */}
          <View style={styles.topRow}>
            <Text style={styles.logo}>SHOPIN</Text>

            <View style={styles.searchContainer}>
              <TextInput
                placeholder="Search"
                placeholderTextColor="#999"
                style={styles.searchInput}
              />

              <TouchableOpacity style={styles.cameraBtn}>
                <Text style={{ fontSize: 16 }}>📷</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* HERO CARD */}
          <View style={styles.heroCard}>

 <Image
  source={require("../../assets/images/salam1.jpg")}
  style={styles.heroImage}
/>

            <View style={styles.heroTextArea}>
              <Text style={styles.introducing}>Introducing</Text>

              <Text style={styles.heroTitle}>Air Max 2090</Text>

              <TouchableOpacity style={styles.buyBtn}>
                <Text style={styles.buyText}>Buy Now</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* SLIDER DOTS */}
          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* CATEGORY */}
        <View style={styles.categoryRow}>

          <View style={styles.categoryItem}>
            <View style={styles.categoryIcon}>
              <Text style={styles.iconText}>⌘</Text>
            </View>
            <Text style={styles.categoryText}>Category</Text>
          </View>

          <View style={styles.categoryItem}>
            <View style={styles.categoryIcon}>
              <Text style={styles.iconText}>📊</Text>
            </View>
            <Text style={styles.categoryText}>Compare</Text>
          </View>

          <View style={styles.categoryItem}>
            <View style={styles.categoryIcon}>
              <Text style={styles.iconText}>🏷️</Text>
            </View>
            <Text style={styles.categoryText}>Sales event</Text>
          </View>

          <View style={styles.categoryItem}>
            <View style={styles.categoryIcon}>
              <Text style={styles.iconText}>🔥</Text>
            </View>
            <Text style={styles.categoryText}>Offers</Text>
          </View>
        </View>

        {/* NEW ARRIVALS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New Arrivals</Text>

          <TouchableOpacity style={styles.viewAllBtn}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* PRODUCTS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productsRow}
        >

          {/* CARD 1 */}
          <View style={styles.productCard}>

            <TouchableOpacity style={styles.heartBtn}>
              <Text>♡</Text>
            </TouchableOpacity>

            <Image
  source={require("../../assets/images/salam2.jpg")}
  style={styles.heroImage}
/>

            <Text style={styles.productName}>Nike Air Max 2090</Text>

            <View style={styles.colorsBox}>
              <Text style={styles.colorsText}>7 Colors</Text>
            </View>

            <View style={styles.bottomRow}>
              <Text style={styles.price}>$150</Text>

              <TouchableOpacity style={styles.plusBtn}>
                <Text style={styles.plusText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* CARD 2 */}
          <View style={styles.productCard}>

            <TouchableOpacity style={styles.heartBtn}>
              <Text>♡</Text>
            </TouchableOpacity>

    <Image
  source={require("../../assets/images/salam3.jpg")}
  style={styles.heroImage}
/>

            <Text style={styles.productName}>Nike React Vision</Text>

            <View style={styles.colorsBox}>
              <Text style={styles.colorsText}>4 Colors</Text>
            </View>

            <View style={styles.bottomRow}>
              <Text style={styles.price}>$140</Text>

              <TouchableOpacity style={styles.plusBtn}>
                <Text style={styles.plusText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* CARD 3 */}
          <View style={styles.productCard}>

            <TouchableOpacity style={styles.heartBtn}>
              <Text>♡</Text>
            </TouchableOpacity>

               <Image
  source={require("../../assets/images/salam4.jpg")}
  style={styles.heroImage}
/>

            <Text style={styles.productName}>Nike Max 270</Text>

            <View style={styles.colorsBox}>
              <Text style={styles.colorsText}>8 Colors</Text>
            </View>

            <View style={styles.bottomRow}>
              <Text style={styles.price}>$160</Text>

              <TouchableOpacity style={styles.plusBtn}>
                <Text style={styles.plusText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </ScrollView>

      {/* BOTTOM TAB */}
      <View style={styles.bottomTab}>

        <View style={styles.tabItem}>
          <Text style={styles.activeTab}>⌂</Text>
          <Text style={styles.activeTabText}>Home</Text>
        </View>

        <View style={styles.tabItem}>
          <Text style={styles.tabText}>⌁</Text>
          <Text style={styles.tabLabel}>Feed</Text>
        </View>

        <View style={styles.tabItem}>
          <Text style={styles.tabText}>🛒</Text>
          <Text style={styles.tabLabel}>Cart</Text>
        </View>

        <View style={styles.tabItem}>
          <Text style={styles.tabText}>💬</Text>
          <Text style={styles.tabLabel}>Message</Text>
        </View>

        <View style={styles.tabItem}>
          <Text style={styles.tabText}>👤</Text>
          <Text style={styles.tabLabel}>User</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },

  header: {
    backgroundColor: "#7C3AED",
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  topRow: {
    marginBottom: 20,
  },

  logo: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 18,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    height: 46,
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 15,
  },

  cameraBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  heroCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  heroImage: {
    width: 150,
    height: 90,
    resizeMode: "contain",
  },

  heroTextArea: {
    flex: 1,
    marginLeft: 10,
  },

  introducing: {
    color: "#666",
    fontSize: 13,
    marginBottom: 4,
  },

  heroTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
    marginBottom: 12,
  },

  buyBtn: {
    backgroundColor: "#222",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignSelf: "flex-start",
  },

  buyText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },

  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 10,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: "#7C3AED",
    width: 18,
  },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 24,
  },

  categoryItem: {
    alignItems: "center",
  },

  categoryIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#EFE7FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  iconText: {
    fontSize: 22,
  },

  categoryText: {
    fontSize: 12,
    color: "#555",
    textAlign: "center",
  },

  sectionHeader: {
    marginTop: 30,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
  },

  viewAllBtn: {
    backgroundColor: "#7C3AED",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  viewAllText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  productsRow: {
    paddingLeft: 20,
    paddingTop: 20,
  },

  productCard: {
    width: 165,
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 14,
    marginRight: 16,
  },

  heartBtn: {
    alignSelf: "flex-end",
  },

  productImage: {
    width: "100%",
    height: 95,
    resizeMode: "contain",
    marginTop: 5,
  },

  productName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111",
    marginTop: 10,
  },

  colorsBox: {
    backgroundColor: "#F3F4F6",
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 8,
  },

  colorsText: {
    fontSize: 11,
    color: "#777",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },

  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },

  plusBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },

  plusText: {
    fontSize: 20,
    fontWeight: "700",
  },

  bottomTab: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 12,
    paddingBottom: 28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    elevation: 15,
  },

  tabItem: {
    alignItems: "center",
  },

  activeTab: {
    fontSize: 20,
    color: "#7C3AED",
  },

  activeTabText: {
    fontSize: 12,
    color: "#7C3AED",
    marginTop: 4,
  },

  tabText: {
    fontSize: 20,
    color: "#999",
  },

  tabLabel: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
});