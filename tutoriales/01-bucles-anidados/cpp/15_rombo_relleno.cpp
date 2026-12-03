// Figura 15: un rombo, relleno, de lado 5.
// Dibuja un rombo: las posiciones del perfil y del relleno escriben "* " y las demás, dos espacios.

#include <iostream>

using namespace std;


int distancia_al_eje(int posicion, int eje) {
    // Distancia de una posición al eje: es la misma a los dos lados.
    if (posicion < eje) {
        return eje - posicion;
    }
    return posicion - eje;
}


bool es_perfil(int distancia_fila, int distancia_columna, int tamano) {
    // Perfil: al alejarse 1 de un eje, se acerca 1 al otro: la suma no cambia.
    return distancia_fila + distancia_columna == tamano - 1;
}


bool es_relleno(int distancia_fila, int distancia_columna, int tamano) {
    // Relleno: está dentro del perfil, más cerca del centro: la suma es menor.
    return distancia_fila + distancia_columna < tamano - 1;
}


int main() {
    // Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    int tamano = 5;
    int total_filas = 2 * tamano - 1;
    int total_columnas = 2 * tamano - 1;

    // Ejes de simetría: la fila y la columna centrales.
    int eje_fila = (total_filas - 1) / 2;
    int eje_columna = (total_columnas - 1) / 2;

    // Recorre las filas de arriba abajo.
    for (int fila = 0; fila < total_filas; fila++) {
        // En cada fila, recorre las columnas de izquierda a derecha.
        for (int columna = 0; columna < total_columnas; columna++) {
            // Distancias de la fila y de la columna a sus ejes.
            int distancia_fila = distancia_al_eje(fila, eje_fila);
            int distancia_columna = distancia_al_eje(columna, eje_columna);

            // Se pinta si la posición está en el perfil o en el relleno.
            if (es_perfil(distancia_fila, distancia_columna, tamano) || es_relleno(distancia_fila, distancia_columna, tamano)) {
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
