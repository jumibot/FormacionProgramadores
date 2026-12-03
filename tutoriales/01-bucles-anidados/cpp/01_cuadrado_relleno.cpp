// Figura 1: cuadrado relleno de lado 5.
// Dibuja un cuadrado de asteriscos: cada posición escribe "* " (un asterisco y un espacio).

#include <iostream>

using namespace std;


int main() {
    // Medidas de la figura: cambia tamano para dibujarla más grande o más pequeña.
    int tamano = 5;
    int total_filas = tamano;
    int total_columnas = tamano;

    // Recorre las filas de arriba abajo.
    for (int fila = 0; fila < total_filas; fila++) {
        // En cada fila, recorre las columnas de izquierda a derecha.
        for (int columna = 0; columna < total_columnas; columna++) {
            // cout no salta de línea: toda la fila va en la misma línea.
            cout << "* ";
        }
        // Al acabar la fila, salta a la línea siguiente.
        cout << endl;
    }

    return 0;
}
