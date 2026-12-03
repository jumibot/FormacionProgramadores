// Figura 11: un triángulo isósceles con la punta hacia arriba (pirámide), relleno, de lado 5.
// Dibuja un triángulo isósceles con la punta hacia arriba (pirámide): las posiciones del perfil y del relleno escriben "* " y las demás, dos espacios.

#include <iostream>

using namespace std;


int distancia_al_eje(int posicion, int eje) {
    // Distancia de una posición al eje: es la misma a los dos lados.
    if (posicion < eje) {
        return eje - posicion;
    }
    return posicion - eje;
}


bool es_perfil(int fila, int distancia_columna) {
    // Perfil: empieza en el eje y, al bajar una fila, se aleja 1 de él.
    return distancia_columna == fila;
}


bool es_relleno(int fila, int distancia_columna) {
    // Relleno: está dentro del perfil, más cerca del eje.
    return distancia_columna < fila;
}


int main() {
    // Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    int tamano = 5;
    int total_filas = tamano;
    int total_columnas = 2 * tamano - 1;

    // Eje de simetría: la columna central.
    int eje_columna = (total_columnas - 1) / 2;

    // Recorre las filas de arriba abajo.
    for (int fila = 0; fila < total_filas; fila++) {
        // En cada fila, recorre las columnas de izquierda a derecha.
        for (int columna = 0; columna < total_columnas; columna++) {
            // Distancia de la columna al eje.
            int distancia_columna = distancia_al_eje(columna, eje_columna);

            // Se pinta si la posición está en el perfil o en el relleno.
            if (es_perfil(fila, distancia_columna) || es_relleno(fila, distancia_columna)) {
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
