import { Ionicons } from "@expo/vector-icons";

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  StyleSheet,
  ActivityIndicator,
  Linking,
} from "react-native";
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { getProductByCode } from "@/service/getProductByCode";
import ResultSearch from "@/components/resultSearch";
import { router, Stack } from "expo-router";

type ScanState = "idle" | "loading" | "found" | "not_found";

export default function Buscar() {
  //const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [scannedProducto, setEscannedProducto] = useState<string | null>(null);

  const [scanState, setScanState] = useState<ScanState>("idle");
  const [permission, requestPermission] = useCameraPermissions();

  //busqueda por texto
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");

  //Esperar,  500 ms desde que el usuario deja de escribir.
  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("SEARCH:", search);
      setTerm(search);
    }, 500);

    return () => clearTimeout(timeout);
  }, [search]);

  console.log("TERM EN BUSCAR:", term);

  const openHandlenModal = () => {
    setEscannedProducto(null);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleRetry = () => {
    setScanState("idle");
    setEscannedProducto(null);
  };

  const handleBarcodeScan = async (result: BarcodeScanningResult) => {
    if (scanState !== "idle") return;

    setScanState("loading");
    setEscannedProducto(result.data);
    console.log(result.data);
    try {
      await getProductByCode(result.data);
      setScanState("found");
    } catch {
      setScanState("not_found");
    }
  };

  const handleGoToProduct = () => {
    if (!scannedProducto) return;
    handleCloseModal();
    router.push({
      pathname: "/categorias/product/[id]",
      params: {
        id: scannedProducto,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Buscar Productos" }} />

      <View>
        <Text style={styles.subtitle}>Buscar Productos</Text>
      </View>

      <View>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#a1a1aa" />

          <TextInput
            placeholder="jugos, nestle, ferrero..."
            placeholderTextColor="#a1a1aa"
            returnKeyType="search"
            style={styles.input}
            value={search}
            onChangeText={setSearch}
          />

          <Pressable
            style={({ pressed }) => [
              styles.scanButton,
              pressed && styles.scanButtonPressed,
            ]}
            onPress={openHandlenModal}
          >
            <Ionicons name="barcode-outline" size={26} color="white" />
          </Pressable>
        </View>
        <ResultSearch search={term} />
      </View>

      {/* MODAL: Escáner de código de barras */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={handleCloseModal}
        transparent
        statusBarTranslucent
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Escanear código de barras</Text>
            <Pressable onPress={handleCloseModal} hitSlop={10}>
              <Ionicons name="close" size={28} color="#1A1A1A" />
            </Pressable>
          </View>

          {!permission ? (
            <View style={styles.permissionBox}>
              <ActivityIndicator size="large" color="#1B9E4B" />
            </View>
          ) : !permission.granted && permission.canAskAgain ? (
            <View style={styles.permissionBox}>
              <Ionicons name="camera-outline" size={64} color="#C4C7CC" />
              <Text style={styles.permissionText}>
                Necesitamos permiso para usar la cámara
              </Text>
              <Pressable
                style={styles.permissionBtn}
                onPress={requestPermission}
              >
                <Text style={styles.permissionBtnText}>Solicitar permiso</Text>
              </Pressable>
            </View>
          ) : !permission.granted && !permission.canAskAgain ? (
            <View style={styles.permissionBox}>
              <Ionicons name="settings-outline" size={64} color="#C4C7CC" />
              <Text style={styles.permissionText}>
                El permiso de cámara fue denegado.{"\n"}Habilitalo desde
                Ajustes.
              </Text>
              <Pressable
                style={styles.permissionBtn}
                onPress={Linking.openSettings}
              >
                <Text style={styles.permissionBtnText}>Ir a Ajustes</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.cameraWrapper}>
              <CameraView
                style={styles.camera}
                facing="back"
                onBarcodeScanned={
                  scanState === "idle" ? handleBarcodeScan : undefined
                }
                barcodeScannerSettings={{
                  barcodeTypes: [
                    "ean13",
                    "ean8",
                    "upc_e",
                    "upc_a",
                    "qr",
                    "code128",
                    "code39",
                    "code93",
                    "itf14",
                    "codabar",
                    "pdf417",
                    "datamatrix",
                    "aztec",
                  ],
                }}
              />

              {scanState === "loading" && (
                <View style={styles.cameraOverlay}>
                  <ActivityIndicator size="large" color="#FFFFFF" />
                  <Text style={styles.overlayText}>Buscando producto…</Text>
                </View>
              )}
            </View>
          )}

          {(scanState === "found" || scanState === "not_found") && (
            <View
              style={[
                styles.resultCard,
                scanState === "not_found" && styles.resultCardError,
              ]}
            >
              {scanState === "found" ? (
                <>
                  <Ionicons name="checkmark-circle" size={36} color="#16a34a" />
                  <Text style={styles.resultTitle}>Producto encontrado</Text>
                  <Text style={styles.resultCode}>{scannedProducto}</Text>
                  <View style={styles.resultActions}>
                    <Pressable
                      style={styles.goButton}
                      onPress={handleGoToProduct}
                    >
                      <Text style={styles.goButtonText}>Ver producto</Text>
                      <Ionicons
                        name="arrow-forward"
                        size={18}
                        color="#FFFFFF"
                      />
                    </Pressable>
                    <Pressable style={styles.retryButton} onPress={handleRetry}>
                      <Text style={styles.retryText}>Volver a escanear</Text>
                    </Pressable>
                  </View>
                </>
              ) : (
                <>
                  <Ionicons name="warning-outline" size={36} color="#ef4444" />
                  <Text style={[styles.resultTitle, { color: "#ef4444" }]}>
                    Producto no encontrado
                  </Text>
                  <Text style={styles.resultCode}>{scannedProducto}</Text>
                  <Text style={styles.resultSub}>
                    Este producto no está en la base de datos
                  </Text>
                  <Pressable style={styles.retryButton} onPress={handleRetry}>
                    <Text style={styles.retryText}>Volver a escanear</Text>
                  </Pressable>
                </>
              )}
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F9",
  },

  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#1f2937",
  },

  subtitle: {
    fontSize: 30,
    color: "black",
    marginTop: 5,
    marginBottom: 20,
    marginLeft: 20,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    margin: 10,
    paddingLeft: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
  },

  scanButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#16a34a",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },

  scanButtonPressed: {
    opacity: 0.7,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "#000",
  },

  modalHeader: {
    position: "absolute",
    top: 45,
    left: 20,
    right: 20,
    zIndex: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
  },

  cameraWrapper: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },
  resultCard: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "white",
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
    elevation: 6,
  },

  resultCardError: {
    borderWidth: 2,
    borderColor: "#ef4444",
  },

  resultTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 10,
  },

  resultCode: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },

  resultSub: {
    marginTop: 10,
    color: "#666",
    textAlign: "center",
  },
  resultActions: {
    width: "100%",
    marginTop: 20,
  },

  goButton: {
    backgroundColor: "#16a34a",
    borderRadius: 14,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },

  goButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 17,
  },

  retryButton: {
    marginTop: 15,
    alignItems: "center",
  },

  retryText: {
    color: "#16a34a",
    fontWeight: "600",
    fontSize: 16,
  },
  permissionBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  permissionText: {
    textAlign: "center",
    fontSize: 17,
    marginTop: 20,
    color: "#666",
  },

  permissionBtn: {
    marginTop: 30,
    backgroundColor: "#16a34a",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 15,
  },

  permissionBtnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 17,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingIcon: {
    marginBottom: 15,
  },

  loadingText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#16a34a",
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  overlayText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  searchButton: {
    marginTop: 20,
    backgroundColor: "#16a34a",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
});
