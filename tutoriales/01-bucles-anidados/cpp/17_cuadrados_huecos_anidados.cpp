// Figura 17: tres cuadrados huecos anidados de lado 11, 7 y 3.
// Dibuja tres cuadrados huecos anidados: las posiciones de sus lados escriben "* " y las demás, dos espacios.

#include <iostream>

using namespace std;


int distancia_al_borde(int posicion, int total) {
    // Distancia de una posición al borde más cercano: 0 en el borde, y la misma a los dos lados.
    if (posicion < total - 1 - posicion) {
        return posicion;
    }
    return total - 1 - posicion;
}


bool es_tapa(int distancia_fila, int distancia_columna) {
    // Tapa: los lados están a distancia par del borde, y la tapa llega hasta las esquinas (distancias iguales).
    return distancia_fila % 2 == 0 && distancia_fila <= distancia_columna;
}


bool es_lateral(int distancia_fila, int distancia_columna) {
    // Lateral: los lados están a distancia par del borde, y el lateral llega hasta las esquinas (distancias iguales).
    return distancia_columna % 2 == 0 && distancia_columna <= distancia_fila;
}


int main() {
    // Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña. Vale cualquier tamaño, par o impar.
    int tamano = 11;
    int total_filas = tamano;
    int total_columnas = tamano;

    // Recorre las filas de arriba abajo.
    for (int fila = 0; fila < total_filas; fila++) {
        // En cada fila, recorre las columnas de izquierda a derecha.
        for (int columna = 0; columna < total_columnas; columna++) {
            // Distancias de la fila y de la columna al borde más cercano.
            int distancia_fila = distancia_al_borde(fila, total_filas);
            int distancia_columna = distancia_al_borde(columna, total_columnas);

            // Se pinta si la posición está en un lado horizontal o en uno vertical.
            if (es_tapa(distancia_fila, distancia_columna) || es_lateral(distancia_fila, distancia_columna)) {
                // Posición pintada: un asterisco y un espacio.
                cout << "* ";
            } else {
                cout << "  ";
            }
        }
        // Al acabar la fila, salta a la línea siguiente.
        cout << endl;
    }

    return 0;
}
