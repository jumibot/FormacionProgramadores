/* Cuadrícula interactiva con depurador: componente propio del documento de bucles en Python.
   Sin librerías, sin red y sin eval. Cada <div class="cuadricula" data-figura="…"> se convierte en una cuadrícula y, a su
   lado, el código resumido del recorrido, que se ejecuta línea a línea como en un depurador. Sin JavaScript (y al imprimir)
   queda su figura fija. Lo que se ve: la cuadrícula, el código con la línea marcada y los botones; el motor guarda por dentro
   las variables, la consola y las llamadas, que se comparan con Python. Los nombres del código están juntos en NOMBRES. El código resumido y el recorrido salen de los mismos
   datos que las funciones de la figura (FIGURAS), para que no se desincronicen. */
(function () {
  'use strict';

  var NOMBRES = {
    fila: 'fila', columna: 'columna', tamano: 'tamano',
    distFila: 'distancia_fila', distColumna: 'distancia_columna', ejeFila: 'eje_fila', ejeColumna: 'eje_columna',
    totalFilas: 'total_filas', totalColumnas: 'total_columnas',
    distancia: 'distancia_al_eje', distanciaBorde: 'distancia_al_borde', tapa: 'es_tapa', lateral: 'es_lateral'
  };

  function eje(total) { return Math.floor((total - 1) / 2); }
  function distanciaAlEje(posicion, ejeDe) { return posicion < ejeDe ? ejeDe - posicion : posicion - ejeDe; }
  /* Figura 17: la distancia al borde más cercano (0 en el borde). Vale con tamaños pares e impares. */
  function distanciaAlBorde(posicion, total) { return posicion < total - 1 - posicion ? posicion : total - 1 - posicion; }
  /* Distancia de la fila o de la columna según el modo: al borde (m.borde) o al eje. */
  function distanciaDe(m, posicion, total) { return m.borde ? distanciaAlBorde(posicion, total) : distanciaAlEje(posicion, eje(total)); }

  /* Una función de la figura: nombre, letra y clase (color) de su parte, la condición tal como está en el código,
     la prueba y la cuenta con los números de la posición, y sus parámetros (si no se dicen, fila, columna y tamano). */
  function fn(nombre, letra, clase, parte, texto, prueba, cuenta, args) {
    return { nombre: nombre, letra: letra, clase: clase, parte: parte, texto: texto, prueba: prueba, cuenta: cuenta, args: args || [NOMBRES.fila, NOMBRES.columna, NOMBRES.tamano] };
  }
  var comp = function (a, op, b) { return a + ' ' + op + ' ' + b; };

  var tapa0 = fn(NOMBRES.tapa, 'T', 'lado', 'un lado horizontal', 'fila == 0',
    function (f) { return f === 0; }, function (f) { return comp(f, '==', 0); });
  var lateral0 = fn(NOMBRES.lateral, 'L', 'lado', 'un lado vertical', 'columna == 0',
    function (f, c) { return c === 0; }, function (f, c) { return comp(c, '==', 0); });

  /* Ejercicio 2: cada lado se pregunta por los dos extremos (el primero y el último) */
  var tapa2 = fn(NOMBRES.tapa, 'T', 'lado', 'un lado horizontal', 'fila == 0 or fila == tamano - 1',
    function (f, c, t) { return f === 0 || f === t - 1; },
    function (f, c, t) { return f === 0 ? comp(f, '==', 0) : comp(f, '==', 0) + ' o ' + comp(f, '==', t - 1); });
  var lateral2 = fn(NOMBRES.lateral, 'L', 'lado', 'un lado vertical', 'columna == 0 or columna == tamano - 1',
    function (f, c, t) { return c === 0 || c === t - 1; },
    function (f, c, t) { return c === 0 ? comp(c, '==', 0) : comp(c, '==', 0) + ' o ' + comp(c, '==', t - 1); });

  /* Figuras 11 a 17: deciden con la distancia al eje. F, DF, DC: los parámetros que usa cada función. */
  var F = NOMBRES.fila, DF = NOMBRES.distFila, DC = NOMBRES.distColumna, T = NOMBRES.tamano;
  function distIgual() { return fn('es_perfil', 'P', 'diag', 'el perfil', 'distancia_columna == fila',
    function (f, d) { return d === f; }, function (f, d) { return comp(d, '==', f); }, [F, DC]); }
  function distMenor() { return fn('es_relleno', 'R', 'lleno', 'el relleno', 'distancia_columna < fila',
    function (f, d) { return d < f; }, function (f, d) { return comp(d, '<', f); }, [F, DC]); }
  function sumaIgual(a) { return fn('es_perfil', 'P', 'diag', 'el perfil', a + ' + distancia_columna == tamano - 1',
    function (f, d, t) { return f + d === t - 1; }, function (f, d, t) { return (f + d) + ' == ' + (t - 1); }, [a, DC, T]); }
  function sumaMenor(a) { return fn('es_relleno', 'R', 'lleno', 'el relleno', a + ' + distancia_columna < tamano - 1',
    function (f, d, t) { return f + d < t - 1; }, function (f, d, t) { return (f + d) + ' < ' + (t - 1); }, [a, DC, T]); }

  /* Figura 17: los lados de los cuadrados están a distancia par del borde (0, 2, 4…). Cada lado combina dos comparaciones con «and» y un resto de división («%»). */
  var tapa17 = fn(NOMBRES.tapa, 'T', 'lado', 'un lado horizontal', 'distancia_fila % 2 == 0 and distancia_fila <= distancia_columna',
    function (df, dc) { return df % 2 === 0 && df <= dc; },
    function (df, dc) { return df + ' % 2 == 0' + (df % 2 === 0 ? ' y ' + comp(df, '<=', dc) : ''); }, [DF, DC]);
  var lateral17 = fn(NOMBRES.lateral, 'L', 'lado', 'un lado vertical', 'distancia_columna % 2 == 0 and distancia_columna <= distancia_fila',
    function (df, dc) { return dc % 2 === 0 && dc <= df; },
    function (df, dc) { return dc + ' % 2 == 0' + (dc % 2 === 0 ? ' y ' + comp(dc, '<=', df) : ''); }, [DF, DC]);

  var NUM = function (a) { return a; };
  var diagI = fn('es_diagonal', 'D', 'diag', 'la diagonal', 'columna == fila',
    function (f, c) { return c === f; }, function (f, c) { return comp(c, '==', f); });
  var diagS = fn('es_diagonal', 'D', 'diag', 'la diagonal', 'fila + columna == tamano - 1',
    function (f, c, t) { return f + c === t - 1; }, function (f, c, t) { return (f + c) + ' == ' + (t - 1); });
  var rellMenor = fn('es_relleno', 'R', 'lleno', 'el relleno', 'columna < fila',
    function (f, c) { return c < f; }, function (f, c) { return comp(c, '<', f); });
  var rellMayor = fn('es_relleno', 'R', 'lleno', 'el relleno', 'columna > fila',
    function (f, c) { return c > f; }, function (f, c) { return comp(c, '>', f); });
  var rellSumaMenor = fn('es_relleno', 'R', 'lleno', 'el relleno', 'fila + columna < tamano - 1',
    function (f, c, t) { return f + c < t - 1; }, function (f, c, t) { return (f + c) + ' < ' + (t - 1); });
  var rellSumaMayor = fn('es_relleno', 'R', 'lleno', 'el relleno', 'fila + columna > tamano - 1',
    function (f, c, t) { return f + c > t - 1; }, function (f, c, t) { return (f + c) + ' > ' + (t - 1); });
  var baseUlt = fn('es_base', 'B', 'lado', 'un lado horizontal', 'fila == tamano - 1',
    function (f, c, t) { return f === t - 1; }, function (f, c, t) { return comp(f, '==', t - 1); });
  /* Las bases de los isósceles: las mismas, con solo los parámetros que usan */
  var baseUltD = fn('es_base', 'B', 'lado', 'un lado horizontal', 'fila == tamano - 1',
    function (f, t) { return f === t - 1; }, function (f, t) { return comp(f, '==', t - 1); }, [F, T]);
  var baseCeroD = fn('es_base', 'B', 'lado', 'un lado horizontal', 'fila == 0',
    function (f) { return f === 0; }, function (f) { return comp(f, '==', 0); }, [F]);
  var baseCero = fn('es_base', 'B', 'lado', 'un lado horizontal', 'fila == 0',
    function (f) { return f === 0; }, function (f) { return comp(f, '==', 0); });
  var lateralUlt = fn('es_lateral', 'L', 'lado', 'un lado vertical', 'columna == tamano - 1',
    function (f, c, t) { return c === t - 1; }, function (f, c, t) { return comp(c, '==', t - 1); });
  function cuadrada(rell, hueco) {
    return {
      filas: function (t) { return t; }, columnas: function (t) { return t; },
      relleno: { rf: false, rc: false, op: 'or', funciones: rell },
      hueco: { rf: false, rc: false, op: 'or', funciones: hueco }
    };
  }

  /* Triángulos isósceles: t filas y 2t - 1 columnas; se decide con la distancia de la columna al eje */
  function isosceles(rell, hueco) {
    return {
      filas: function (t) { return t; }, columnas: function (t) { return 2 * t - 1; }, textoColumnas: '2 * tamano - 1',
      relleno: { rf: false, rc: true, op: 'or', funciones: rell },
      hueco: { rf: false, rc: true, op: 'or', funciones: hueco }
    };
  }

  /* Figuras. Cada modo dice si usa la distancia de la fila (rf) y la de la columna (rc) a su eje, cómo se unen las funciones (op) y cuáles son.
     Sin funciones, se escribe «* » en todas las posiciones. Para añadir una figura basta con añadir su entrada. */
  var FIGURAS = {
    cuadrado_lleno: {
      filas: function (t) { return t; }, columnas: function (t) { return t; },
      relleno: { rf: false, rc: false, op: 'and', funciones: [] }
    },
    cuadrado: {
      filas: function (t) { return t; }, columnas: function (t) { return t; },
      hueco: { rf: false, rc: false, op: 'or', funciones: [tapa2, lateral2] }
    },
    rect_bi: cuadrada([diagI, rellMenor], [diagI, baseUlt, lateral0]),
    rect_ai: cuadrada([diagS, rellSumaMenor], [diagS, baseCero, lateral0]),
    rect_bd: cuadrada([diagS, rellSumaMayor], [diagS, baseUlt, lateralUlt]),
    rect_ad: cuadrada([diagI, rellMayor], [diagI, baseCero, lateralUlt]),
    iso_arriba: isosceles([distIgual(), distMenor()], [distIgual(), baseUltD]),
    iso_abajo: isosceles([sumaIgual(F), sumaMenor(F)], [sumaIgual(F), baseCeroD]),
    rombo: {
      filas: function (t) { return 2 * t - 1; }, columnas: function (t) { return 2 * t - 1; }, textoFilas: '2 * tamano - 1', textoColumnas: '2 * tamano - 1',
      relleno: { rf: true, rc: true, op: 'or', funciones: [sumaIgual(DF), sumaMenor(DF)] },
      hueco: { rf: true, rc: true, op: 'or', funciones: [sumaIgual(DF)] }
    },
    anidados: {
      filas: function (t) { return t; }, columnas: function (t) { return t; },
      hueco: { rf: true, rc: true, borde: true, op: 'or', funciones: [tapa17, lateral17], donde: 'un lado horizontal o en uno vertical' }
    }
  };

  var PRIORIDAD = { diag: 3, lado: 2, lleno: 1 };

  /* Evalúa las funciones del if como Python: con «or» se para en la primera verdadera; con «and», en la primera falsa. */
  function evaluarFunciones(m, env) {
    var detalle = [], omitidas = [], parar = false, todas = true, alguna = false;
    m.funciones.forEach(function (f) {
      if (parar) { omitidas.push(f); return; }
      var args = f.args.map(function (a) { return env[a]; });
      var v = f.prueba.apply(null, args);
      detalle.push({ f: f, v: v, args: args, cuenta: f.cuenta.apply(null, args) });
      if (v) alguna = true; else todas = false;
      if (m.op === 'or' && v) parar = true;
      if (m.op === 'and' && !v) parar = true;
    });
    var pinta = m.funciones.length === 0 ? true : (m.op === 'and' ? todas : alguna);
    return { detalle: detalle, omitidas: omitidas, pinta: pinta };
  }

  /* Los valores con los que se llama a las funciones, por el nombre que tienen en el código. */
  function entorno(fig, t, fila, col, df, dc) {
    var env = {};
    env[NOMBRES.fila] = fila; env[NOMBRES.columna] = col; env[NOMBRES.tamano] = t; env[NOMBRES.distFila] = df; env[NOMBRES.distColumna] = dc;
    env[NOMBRES.ejeFila] = eje(fig.filas(t)); env[NOMBRES.ejeColumna] = eje(fig.columnas(t));
    return env;
  }

  /* Lo que decide el programa en una posición, con los mismos nombres que el código. */
  function calcularPosicion(fig, modo, t, fila, col) {
    var m = fig[modo];
    var tf = fig.filas(t), tc = fig.columnas(t);
    var df = m.rf ? distanciaDe(m, fila, tf) : null;
    var dc = m.rc ? distanciaDe(m, col, tc) : null;
    var ev = evaluarFunciones(m, entorno(fig, t, fila, col, df, dc));
    var valores = {}, letras = '', clase = null;
    m.funciones.forEach(function (f) { valores[f.nombre] = null; });
    ev.detalle.forEach(function (x) {
      valores[x.f.nombre] = x.v;
      if (x.v) {
        if (letras.indexOf(x.f.letra) < 0) letras += x.f.letra;
        if (!clase || PRIORIDAD[x.f.clase] > PRIORIDAD[clase]) clase = x.f.clase;
      }
    });
    if (m.funciones.length === 0) { letras = '*'; clase = 'lleno'; }
    return { fila: fila, columna: col, distFila: df, distColumna: dc, valores: valores, detalle: ev.detalle, omitidas: ev.omitidas,
      pinta: ev.pinta, letras: ev.pinta ? letras : '', clase: ev.pinta ? clase : null };
  }

  function calcular(figura, modo, t) {
    var fig = FIGURAS[figura], res = [];
    for (var f = 0; f < fig.filas(t); f++)
      for (var c = 0; c < fig.columnas(t); c++) res.push(calcularPosicion(fig, modo, t, f, c));
    return res;
  }

  /* El código resumido del recorrido, línea a línea, con su tipo. «paso» es si el depurador se para en ella. */
  /* Los comentarios del código son los de los programas .py (las medidas, solo el principio). No son pasos. */
  var COMENTARIOS = {
    medidas: 'Medidas de la figura.', eje: 'Eje de simetría: la columna central.', ejes: 'Ejes de simetría: la fila y la columna centrales.',
    filas: 'Recorre las filas de arriba abajo.', columnas: 'En cada fila, recorre las columnas de izquierda a derecha.',
    distancia: 'Distancia de la columna al eje.', distancias: 'Distancias de la fila y de la columna a sus ejes.',
    distanciasBorde: 'Distancias de la fila y de la columna al borde más cercano.',
    linea: 'Al acabar la fila, salta a la línea siguiente.',
    donde: { 'es_tapa es_lateral': 'una tapa o en un lateral', 'es_diagonal es_relleno': 'la diagonal o en el relleno',
      'es_diagonal es_base es_lateral': 'alguno de los tres lados', 'es_perfil es_relleno': 'el perfil o en el relleno',
      'es_perfil es_base': 'el perfil o en la base', 'es_perfil': 'el perfil' }
  };
  /* La llamada que calcula una distancia, al borde o al eje. */
  function llamadaDist(m, pos, total, ejeDe) {
    return m.borde ? NOMBRES.distanciaBorde + '(' + pos + ', ' + total + ')' : NOMBRES.distancia + '(' + pos + ', ' + ejeDe + ')';
  }
  function lineasDe(fig, modo, t) {
    var m = fig[modo], L = [];
    function add(texto, tipo, paso) { L.push({ texto: texto, tipo: tipo, paso: !!paso }); }
    add('# ' + COMENTARIOS.medidas, 'comentario');
    add(NOMBRES.tamano + ' = ' + t, 'medida');
    add(NOMBRES.totalFilas + ' = ' + (fig.textoFilas || NOMBRES.tamano), 'medida');
    add(NOMBRES.totalColumnas + ' = ' + (fig.textoColumnas || NOMBRES.tamano), 'medida');
    if (m.rc && !m.borde) { add('', 'blanco'); add('# ' + (m.rf ? COMENTARIOS.ejes : COMENTARIOS.eje), 'comentario'); }
    if (m.rf && !m.borde) add(NOMBRES.ejeFila + ' = (' + NOMBRES.totalFilas + ' - 1) // 2', 'medida');
    if (m.rc && !m.borde) add(NOMBRES.ejeColumna + ' = (' + NOMBRES.totalColumnas + ' - 1) // 2', 'medida');
    add('', 'blanco');
    var ayudas = [];
    if (m.rf || m.rc) ayudas.push((m.borde ? NOMBRES.distanciaBorde : NOMBRES.distancia) + '()');
    m.funciones.forEach(function (f) { ayudas.push(f.nombre + '()'); });
    if (ayudas.length) {
      var lista = ayudas.length > 1 ? ayudas.slice(0, -1).join(', ') + ' y ' + ayudas[ayudas.length - 1] : ayudas[0];
      add('# ' + lista + ': están en el programa completo', 'comentario');
      add('', 'blanco');
    }
    add('# ' + COMENTARIOS.filas, 'comentario');
    add('for ' + NOMBRES.fila + ' in range(' + NOMBRES.totalFilas + '):', 'for-fila', true);
    add('    # ' + COMENTARIOS.columnas, 'comentario');
    add('    for ' + NOMBRES.columna + ' in range(' + NOMBRES.totalColumnas + '):', 'for-col', true);
    if (m.rc) add('        # ' + (m.borde ? COMENTARIOS.distanciasBorde : m.rf ? COMENTARIOS.distancias : COMENTARIOS.distancia), 'comentario');
    if (m.rf) add('        ' + NOMBRES.distFila + ' = ' + llamadaDist(m, NOMBRES.fila, NOMBRES.totalFilas, NOMBRES.ejeFila), 'dist-f', true);
    if (m.rc) add('        ' + NOMBRES.distColumna + ' = ' + llamadaDist(m, NOMBRES.columna, NOMBRES.totalColumnas, NOMBRES.ejeColumna), 'dist-c', true);
    if ((m.rf || m.rc) && m.funciones.length) add('', 'blanco');
    if (m.funciones.length) {
      var llam = m.funciones.map(function (f) { return f.nombre + '(' + f.args.join(', ') + ')'; });
      add('        # Se pinta si la posición está en ' + (m.donde || COMENTARIOS.donde[m.funciones.map(function (f) { return f.nombre; }).join(' ')]) + '.', 'comentario');
      add('        if ' + llam.join(' ' + m.op + ' ') + ':', 'if', true);
      add('            print("* ", end="")', 'print-ast', true);
      add('        else:', 'else');
      add('            print("  ", end="")', 'print-esp', true);
    } else {
      add('        print("* ", end="")', 'print-ast', true);
    }
    add('    # ' + COMENTARIOS.linea, 'comentario');
    add('    print()', 'print-nl', true);
    return L;
  }

  /* El mismo código resumido en C++ (los .cpp de la carpeta cpp/): los mismos pasos, con sus líneas de C++. Las llaves
     de cierre y el «} else {» no son pasos, como el «else:» de Python. */
  function lineasCpp(fig, modo, t) {
    var m = fig[modo], L = [];
    function add(texto, tipo, paso) { L.push({ texto: texto, tipo: tipo, paso: !!paso }); }
    add('// ' + COMENTARIOS.medidas, 'comentario');
    add('int ' + NOMBRES.tamano + ' = ' + t + ';', 'medida');
    add('int ' + NOMBRES.totalFilas + ' = ' + (fig.textoFilas || NOMBRES.tamano) + ';', 'medida');
    add('int ' + NOMBRES.totalColumnas + ' = ' + (fig.textoColumnas || NOMBRES.tamano) + ';', 'medida');
    if (m.rc && !m.borde) { add('', 'blanco'); add('// ' + (m.rf ? COMENTARIOS.ejes : COMENTARIOS.eje), 'comentario'); }
    if (m.rf && !m.borde) add('int ' + NOMBRES.ejeFila + ' = (' + NOMBRES.totalFilas + ' - 1) / 2;', 'medida');
    if (m.rc && !m.borde) add('int ' + NOMBRES.ejeColumna + ' = (' + NOMBRES.totalColumnas + ' - 1) / 2;', 'medida');
    add('', 'blanco');
    var ayudas = [];
    if (m.rf || m.rc) ayudas.push((m.borde ? NOMBRES.distanciaBorde : NOMBRES.distancia) + '()');
    m.funciones.forEach(function (f) { ayudas.push(f.nombre + '()'); });
    if (ayudas.length) {
      var lista = ayudas.length > 1 ? ayudas.slice(0, -1).join(', ') + ' y ' + ayudas[ayudas.length - 1] : ayudas[0];
      add('// ' + lista + ': están en el programa completo', 'comentario');
      add('', 'blanco');
    }
    add('// ' + COMENTARIOS.filas, 'comentario');
    add('for (int ' + NOMBRES.fila + ' = 0; ' + NOMBRES.fila + ' < ' + NOMBRES.totalFilas + '; ' + NOMBRES.fila + '++) {', 'for-fila', true);
    add('    // ' + COMENTARIOS.columnas, 'comentario');
    add('    for (int ' + NOMBRES.columna + ' = 0; ' + NOMBRES.columna + ' < ' + NOMBRES.totalColumnas + '; ' + NOMBRES.columna + '++) {', 'for-col', true);
    if (m.rc) add('        // ' + (m.borde ? COMENTARIOS.distanciasBorde : m.rf ? COMENTARIOS.distancias : COMENTARIOS.distancia), 'comentario');
    if (m.rf) add('        int ' + NOMBRES.distFila + ' = ' + llamadaDist(m, NOMBRES.fila, NOMBRES.totalFilas, NOMBRES.ejeFila) + ';', 'dist-f', true);
    if (m.rc) add('        int ' + NOMBRES.distColumna + ' = ' + llamadaDist(m, NOMBRES.columna, NOMBRES.totalColumnas, NOMBRES.ejeColumna) + ';', 'dist-c', true);
    if ((m.rf || m.rc) && m.funciones.length) add('', 'blanco');
    if (m.funciones.length) {
      var llam = m.funciones.map(function (f) { return f.nombre + '(' + f.args.join(', ') + ')'; });
      add('        // Se pinta si la posición está en ' + (m.donde || COMENTARIOS.donde[m.funciones.map(function (f) { return f.nombre; }).join(' ')]) + '.', 'comentario');
      add('        if (' + llam.join(m.op === 'and' ? ' && ' : ' || ') + ') {', 'if', true);
      add('            cout << "* ";', 'print-ast', true);
      add('        } else {', 'else');
      add('            cout << "  ";', 'print-esp', true);
      add('        }', 'cierre');
    } else {
      add('        cout << "* ";', 'print-ast', true);
    }
    add('    }', 'cierre');
    add('    // ' + COMENTARIOS.linea, 'comentario');
    add('    cout << endl;', 'print-nl', true);
    add('}', 'cierre');
    return L;
  }

  /* Ejecuta el recorrido del programa y guarda el estado ANTES de ejecutar cada línea: la línea marcada (la siguiente), los
     valores de las variables y lo que lleva escrito la consola. Las llamadas a funciones se ejecutan de una vez. */
  function trazar(figura, modo, t, lenguaje) {
    var fig = FIGURAS[figura], m = fig[modo];
    var TF = fig.filas(t), TC = fig.columnas(t);
    var L = lenguaje === 'cpp' ? lineasCpp(fig, modo, t) : lineasDe(fig, modo, t);
    var idx = {};
    L.forEach(function (l, i) { if (l.paso) idx[l.tipo] = i; });
    var datos = calcular(figura, modo, t);
    var vars = { fila: null, columna: null, distancia_fila: null, distancia_columna: null };
    var consola = '', escritas = 0, estados = [], inicios = {};
    var fi = 0, ci = 0, pc = idx['for-fila'], hecho = null, cambiado = [], flag = -1;
    var primeroCuerpo = m.rf ? idx['dist-f'] : (m.rc ? idx['dist-c'] : (m.funciones.length ? idx['if'] : idx['print-ast']));
    var CUERPO = { 'dist-f': 1, 'dist-c': 1, 'if': 1, 'print-ast': 1, 'print-esp': 1 };
    while (true) {
      var tipo = pc >= 0 ? L[pc].tipo : null;
      var pos = null;
      if (CUERPO[tipo] && vars.fila !== null && vars.columna !== null) pos = [vars.fila, vars.columna];
      estados.push({ linea: pc, vars: { fila: vars.fila, columna: vars.columna, distancia_fila: vars.distancia_fila, distancia_columna: vars.distancia_columna },
        consola: consola, escritas: escritas, cambiado: cambiado, hecho: hecho, inicio: flag, pos: pos });
      if (flag >= 0) inicios[flag] = estados.length - 1;
      if (pc < 0) break;
      cambiado = []; flag = -1;
      var h = { texto: '', llamadas: [], omitidas: [] };
      if (tipo === 'for-fila') {
        if (fi < TF) { vars.fila = fi++; ci = 0; cambiado = ['fila']; h.texto = 'range() da el siguiente valor: fila = ' + vars.fila + '.'; pc = idx['for-col']; }
        else { h.texto = 'No quedan filas: sale del bucle.'; pc = -1; }
      } else if (tipo === 'for-col') {
        if (ci < TC) { vars.columna = ci++; cambiado = ['columna']; h.texto = 'range() da el siguiente valor: columna = ' + vars.columna + '.'; pc = primeroCuerpo; flag = vars.fila * TC + vars.columna; }
        else { h.texto = 'No quedan columnas: sale del bucle de las columnas.'; pc = idx['print-nl']; }
      } else if (tipo === 'dist-f') {
        var ejeF = m.borde ? TF : eje(TF), rf = distanciaDe(m, vars.fila, TF), nF = m.borde ? NOMBRES.distanciaBorde : NOMBRES.distancia;
        vars.distancia_fila = rf; cambiado = ['distancia_fila'];
        h.llamadas.push({ nombre: nF, args: [vars.fila, ejeF], ret: rf });
        h.texto = 'distancia_fila = ' + nF + '(' + vars.fila + ', ' + ejeF + ') = ' + rf + '.';
        pc = m.rc ? idx['dist-c'] : (m.funciones.length ? idx['if'] : idx['print-ast']);
      } else if (tipo === 'dist-c') {
        var ejeC = m.borde ? TC : eje(TC), rc = distanciaDe(m, vars.columna, TC), nC = m.borde ? NOMBRES.distanciaBorde : NOMBRES.distancia;
        vars.distancia_columna = rc; cambiado = ['distancia_columna'];
        h.llamadas.push({ nombre: nC, args: [vars.columna, ejeC], ret: rc });
        h.texto = 'distancia_columna = ' + nC + '(' + vars.columna + ', ' + ejeC + ') = ' + rc + '.';
        pc = m.funciones.length ? idx['if'] : idx['print-ast'];
      } else if (tipo === 'if') {
        var ev = evaluarFunciones(m, entorno(fig, t, vars.fila, vars.columna, vars.distancia_fila, vars.distancia_columna));
        ev.detalle.forEach(function (x) { h.llamadas.push({ nombre: x.f.nombre, args: x.args, ret: x.v, cuenta: x.cuenta, texto: x.f.texto }); });
        h.omitidas = ev.omitidas.map(function (f) { return f.nombre; });
        h.texto = 'El if es ' + (ev.pinta ? 'verdadero: sigue por el print de «* ».' : 'falso: salta el print de «* » y sigue por el else.');
        pc = ev.pinta ? idx['print-ast'] : idx['print-esp'];
      } else if (tipo === 'print-ast' || tipo === 'print-esp') {
        consola += tipo === 'print-ast' ? '* ' : '  '; escritas++;
        h.texto = tipo === 'print-ast' ? 'Escribe «* » en la consola.' : 'Escribe dos espacios en la consola.';
        pc = idx['for-col'];
      } else if (tipo === 'print-nl') {
        consola += '\n'; h.texto = 'Salta de línea.'; pc = idx['for-fila'];
      }
      hecho = h;
    }
    return { lineas: L, estados: estados, pasos: estados.length - 1, inicios: inicios, datos: datos, filas: TF, columnas: TC };
  }

  /* Lo que ejecuta cada paso, para compararlo con Python. */
  function ejecuciones(figura, modo, t, lenguaje) {
    var tr = trazar(figura, modo, t, lenguaje), out = [];
    for (var i = 0; i < tr.pasos; i++) {
      out.push({ linea: tr.lineas[tr.estados[i].linea].texto, vars: tr.estados[i].vars, consola: tr.estados[i].consola, llamadas: tr.estados[i + 1].hecho.llamadas, omitidas: tr.estados[i + 1].hecho.omitidas });
    }
    return out;
  }

  var contador = 0;
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function boton(txt, extra) {
    var b = el('button', 'cd-boton' + (extra ? ' ' + extra : ''), txt);
    b.type = 'button';
    return b;
  }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* Colorea una línea de Python con las clases del documento (sx-…), sin copiar su código. */
  var RE_TOKEN_PY = /("[^"]*")|(#.*$)|\b(for|in|if|else|or|and)\b|\b(range|print|distancia_al_eje|distancia_al_borde|es_tapa|es_lateral|es_diagonal|es_perfil|es_relleno|es_base)\b|\b(\d+)\b/g;
  function conCortes(destino, s) {
    var partes = s.split('(');
    for (var i = 0; i < partes.length; i++) {
      if (partes[i]) destino.appendChild(document.createTextNode(partes[i]));
      if (i < partes.length - 1) { destino.appendChild(document.createTextNode('(')); destino.appendChild(document.createElement('wbr')); }
    }
  }
  /* La misma regla para C++: cadenas, comentarios //, palabras reservadas, funciones y números. */
  var RE_TOKEN_CPP = /("[^"]*")|(\/\/.*$)|\b(for|int|bool|if|else|return)\b|\b(cout|endl|distancia_al_eje|distancia_al_borde|es_tapa|es_lateral|es_diagonal|es_perfil|es_relleno|es_base)\b|\b(\d+)\b/g;
  function colorear(linea, destino, lenguaje) {
    var ult = 0, m, RE_TOKEN = lenguaje === 'cpp' ? RE_TOKEN_CPP : RE_TOKEN_PY;
    RE_TOKEN.lastIndex = 0;
    while ((m = RE_TOKEN.exec(linea)) !== null) {
      if (m.index > ult) conCortes(destino, linea.slice(ult, m.index));
      var cls = m[1] ? 'sx-s' : (m[2] ? 'sx-c' : (m[3] ? 'sx-k' : (m[4] ? 'sx-f' : 'sx-n')));
      destino.appendChild(el('span', cls, m[0]));
      ult = m.index + m[0].length;
    }
    if (ult < linea.length) conCortes(destino, linea.slice(ult));
  }


  /* ---- Plegado por ámbitos, con la misma regla de sangría que resaltar_codigo.py: una línea seguida de otras más sangradas
     abre un ámbito. Las líneas plegadas se ocultan por su alto (siguen en el texto, así que al seleccionar y copiar no se pierden)
     y llevan aria-hidden; cada ámbito se pliega por separado. Las flechas no tienen texto. */
  function ambitosSangria(textos) {
    var sang = textos.map(function (l) { return l.trim() ? l.length - l.replace(/^[ \t]+/, '').length : null; });
    var out = [];
    for (var i = 0; i < sang.length; i++) {
      if (sang[i] === null) continue;
      var fin = null;
      for (var j = i + 1; j < sang.length; j++) { if (sang[j] !== null) { if (sang[j] <= sang[i]) break; fin = j; } }
      if (fin !== null) out.push([i, fin]);
    }
    return out;
  }
  /* ---- El código de los cuadros no se copia: se remite al repositorio. El texto que no es código se copia como siempre. ---- */
  var CODIGO_SEL = '.cm .cm-pre, .fragmento .fr-cod, .cd-codigo, .cd-s-codigo';
  var PIEZAS_SEL = '.cm-pre, .fr-cod, .cd-codigo, .cd-s-codigo, .cm-l, .fr-l, .cd-linea, .cd-s-l';
  /* La dirección del programa del lenguaje de la caja (la que está dentro de .solo-cpp o .solo-py) o, si la caja vale para
     los dos, del lenguaje elegido. Si la sección aún no tiene el programa de ese lenguaje, el de Python. */
  function urlCodigo(caja) {
    var sec = caja.closest ? caja.closest('details.seccion') : null;
    if (!sec) return '';
    var len = caja.closest('.solo-cpp') ? 'cpp' : (caja.closest('.solo-py') ? 'py' : lenguajeActual());
    var a = sec.querySelector('a[href$=".' + len + '"]') || sec.querySelector('a[href$=".py"]');
    return a ? a.href : '';
  }
  var avisoEl = null, avisoTxt = null, avisoMsg = null, avisoEnl = null;
  function aviso(caja, url) {
    if (!avisoEl) {
      avisoEl = el('div', 'fb-aviso'); avisoEl.setAttribute('role', 'status'); avisoEl.hidden = true;
      avisoTxt = el('span', 'fb-aviso-txt', ''); avisoMsg = document.createTextNode('');
      avisoEnl = el('a', 'fb-aviso-enl', 'el repositorio'); avisoEnl.target = '_blank'; avisoEnl.rel = 'noopener';
      var cerrar = el('button', 'fb-aviso-cerrar', '×'); cerrar.type = 'button'; cerrar.setAttribute('aria-label', 'Cerrar el aviso');
      cerrar.addEventListener('click', function () { avisoEl.hidden = true; });
      avisoTxt.appendChild(avisoMsg); avisoTxt.appendChild(avisoEnl); avisoTxt.appendChild(document.createTextNode('.'));      // una sola frase, con el punto pegado al enlace
      avisoEl.appendChild(avisoTxt); avisoEl.appendChild(cerrar);
      document.body.appendChild(avisoEl);
      document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && avisoEl && !avisoEl.hidden) avisoEl.hidden = true; });
    }
    avisoMsg.data = 'Descarga el código completo actualizado en ';
    if (url) avisoEnl.href = url; else avisoEnl.removeAttribute('href');      // sin dirección, no se queda la de la caja anterior
    avisoEl.hidden = false;
    var r = caja.getBoundingClientRect(), y = window.scrollY + (r.bottom + 90 < window.innerHeight ? r.bottom + 6 : Math.max(r.top, 8) + 8), x = window.scrollX + Math.max(8, r.left);
    avisoEl.style.top = y + 'px'; avisoEl.style.left = x + 'px';
  }
  function enCampoEditable(n) {
    n = n && (n.nodeType === 1 ? n : n.parentElement);
    return !!(n && n.closest && n.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'));
  }
  function manejarCopia(ev) {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || !sel.rangeCount || !ev.clipboardData) return;
    if (enCampoEditable(document.activeElement) || enCampoEditable(sel.anchorNode)) return;
    var rango = sel.getRangeAt(0);
    var cajas = Array.prototype.filter.call(document.querySelectorAll(CODIGO_SEL), function (c) { return rango.intersectsNode(c); });
    if (!cajas.length) return;
    var linea = function (c) { return 'Código en el repositorio: ' + urlCodigo(c); };
    var texto, html;
    var dentro = cajas.filter(function (c) { return c.contains(rango.commonAncestorContainer); })[0];
    if (dentro) { texto = linea(dentro); html = '<p>' + texto.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>'; }
    else {
      var cont = document.createElement('div');
      cont.setAttribute('aria-hidden', 'true'); cont.style.cssText = 'position:fixed;left:-99999px;top:0;width:640px;white-space:normal';
      /* Cada caja real y sus líneas llevan un instante su dirección: el clon la conserva y así se sabe a qué figura pertenece cada trozo. */
      var marcadas = [];
      cajas.forEach(function (c) {
        var u = urlCodigo(c), v = (c.checkVisibility ? c.checkVisibility() : c.getClientRects().length) ? '1' : '';
        [c].concat(Array.prototype.slice.call(c.querySelectorAll(PIEZAS_SEL))).forEach(function (x) { x.setAttribute('data-cref', u); x.setAttribute('data-cvis', v); marcadas.push(x); });
      });
      try { cont.appendChild(rango.cloneContents()); } finally { marcadas.forEach(function (x) { x.removeAttribute('data-cref'); x.removeAttribute('data-cvis'); }); }
      /* El clon no lleva el ancestro común: se buscan las cajas y las líneas por su clase, sin padres. Un trozo de caja se sustituye entero; una sola línea por figura. */
      /* Primero, las que se ven: innerText no incluye lo oculto (la versión para imprimir o lo plegado), y la línea se perdería en el texto plano. */
      var dadas = {}, piezas = Array.prototype.slice.call(cont.querySelectorAll(PIEZAS_SEL)), seVe = function (c) { return c.getAttribute('data-cvis') === '1'; };
      piezas.filter(seVe).concat(piezas.filter(function (c) { return !seVe(c); })).forEach(function (c) {
        if (!cont.contains(c)) return;
        var u = c.getAttribute('data-cref') || '', padre = c.parentNode;
        if (dadas[u]) { padre.removeChild(c); return; }
        dadas[u] = true; var p = document.createElement('p');
        p.textContent = 'Código en el repositorio: ' + u; padre.replaceChild(p, c);
      });
      document.body.appendChild(cont); texto = cont.innerText; html = cont.innerHTML; cont.parentNode.removeChild(cont);
    }
    ev.clipboardData.setData('text/plain', texto); ev.clipboardData.setData('text/html', html);
    ev.preventDefault();
    aviso(cajas[0], urlCodigo(cajas[0]));
  }
  document.addEventListener('copy', manejarCopia, true);
  document.addEventListener('cut', manejarCopia, true);
  document.addEventListener('dragstart', function (ev) {
    var t = ev.target; t = t && (t.nodeType === 1 ? t : t.parentElement);
    var caja = t && t.closest ? t.closest(CODIGO_SEL) : null;
    if (caja) { ev.preventDefault(); aviso(caja, urlCodigo(caja)); }
  }, true);
  var contadorPlegado = 0;
  function Plegado(lineas, ambitos, texto, fabrica, alCambiar) {
    var pleg = {}, botones = {}, base = 'amb' + (++contadorPlegado);
    lineas.forEach(function (l, k) { l.id = base + '-l' + k; });
    ambitos.forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'amb-flecha';
      b.setAttribute('aria-expanded', 'true');
      var ids = []; for (var k = a[0] + 1; k <= a[1]; k++) ids.push(lineas[k].id);
      b.setAttribute('aria-controls', ids.join(' '));
      b.setAttribute('aria-label', 'Plegar o desplegar: ' + texto(a[0]).trim().slice(0, 60));
      b.addEventListener('click', function (ev) { ev.stopPropagation(); alternar(a[0]); });
      botones[a[0]] = b; fabrica(lineas[a[0]], b);
    });
    function aplicar() {
      var ocultas = [];
      ambitos.forEach(function (a) { if (pleg[a[0]]) for (var k = a[0] + 1; k <= a[1]; k++) ocultas[k] = true; });
      lineas.forEach(function (l, k) {
        var o = !!ocultas[k];
        l.classList.toggle('oculta', o);
        if (o) l.setAttribute('aria-hidden', 'true'); else l.removeAttribute('aria-hidden');
        var b = botones[k];
        if (b) { b.tabIndex = o ? -1 : 0; b.setAttribute('aria-expanded', pleg[k] ? 'false' : 'true'); }
        l.classList.toggle('plegado', !!pleg[k]);
      });
      if (alCambiar) alCambiar();
    }
    function alternar(i) {
      var a = ambitos.filter(function (x) { return x[0] === i; })[0];
      var plegando = !pleg[i];
      var act = document.activeElement, dentro = false;
      if (plegando && act) for (var k = a[0] + 1; k <= a[1]; k++) if (lineas[k].contains(act)) dentro = true;
      if (plegando) pleg[i] = true; else delete pleg[i];
      aplicar();
      if (dentro) botones[i].focus();
    }
    function desplegarPara(idx) {
      var cambio = false;
      ambitos.forEach(function (a) { if (pleg[a[0]] && idx > a[0] && idx <= a[1]) { delete pleg[a[0]]; cambio = true; } });
      if (cambio) aplicar();
      return cambio;
    }
    function ambitoPlegadoQueOculta(idx) {
      var r = null;
      ambitos.forEach(function (a) { if (pleg[a[0]] && idx > a[0] && idx <= a[1] && (r === null || a[0] < r)) r = a[0]; });
      return r;
    }
    return { alternar: alternar, aplicar: aplicar, desplegarPara: desplegarPara, ocultaQuien: ambitoPlegadoQueOculta, botones: botones,
      plegados: function () { return Object.keys(pleg).length; } };
  }

  /* Plegado del código explicado (.cm) y de los fragmentos (.fr-cod): los ámbitos los calcula el generador con las funciones de
     resaltar_codigo.py y los deja en data-amb (índice de la última línea del cuerpo). */
  function iniciarPlegadoCodigo(raiz) {
    var bloques = (raiz || document).querySelectorAll('.cm .cm-pre, .fragmento .fr-cod');
    for (var q = 0; q < bloques.length; q++) {
      var pre = bloques[q];
      pre.querySelectorAll('.amb-flecha').forEach(function (x) { x.remove(); });
      var lineas = Array.prototype.slice.call(pre.querySelectorAll('.cm-l, .fr-l'));
      lineas.forEach(function (l) { l.classList.remove('oculta', 'plegado'); l.removeAttribute('aria-hidden'); });
      var ambs = [];
      lineas.forEach(function (l, k) { var f = l.getAttribute('data-amb'); if (f !== null) ambs.push([k, parseInt(f, 10)]); });
      if (!ambs.length) continue;
      pre.setAttribute('data-plegable', '1'); pre.classList.add('con-ambitos');
      Plegado(lineas, ambs, function (k) { return lineas[k].textContent; }, function (linea, boton) { linea.insertBefore(boton, linea.firstChild); });
    }
  }

  function Instancia(raiz) {
    var figura = raiz.getAttribute('data-figura');
    var lenguaje = raiz.getAttribute('data-lenguaje') === 'cpp' ? 'cpp' : 'py';
    var fig = FIGURAS[figura];
    if (!fig) return;
    var modos = (raiz.getAttribute('data-modos') || 'relleno,hueco').split(',').filter(function (m) { return fig[m]; });
    var tamanos = (raiz.getAttribute('data-tamanos') || '3,4,5,6,7').split(',').map(Number);
    var tamano = parseInt(raiz.getAttribute('data-defecto') || '5', 10);
    var modo = modos[0];
    var hayRef = modos.some(function (m) { return fig[m].rf || fig[m].rc; });
    var tr = null, celdas = [], cabC = [], cabF = [], total = 0, filas = 0, cols = 0, plegadoDep = null, lineasEls = [];
    var k = 0, timer = null, sim = false, celda = 40, cab = 30, foco = 0;
    /* Opción data-colores="si" (figuras 11 a 17, las que comparan distancias): la fila y su distancia en rojo, la columna y la suya en azul,
       con leyenda; y en el código se iluminan las variables que enseña la cuadrícula. */
    var colores = raiz.getAttribute('data-colores') === 'si';
    if (colores) { raiz.classList.add('cd-colores'); if (hayRef) sim = true; }
    contador++;

    var vivo = el('div', 'cuadricula-vivo');
    vivo.setAttribute('role', 'group');
    vivo.setAttribute('aria-label', 'Cuadrícula con el código del recorrido, que se ejecuta línea a línea');
    var barra = el('div', 'cd-barra');
    var zRej = el('div', 'cd-z-rej'), zCtl = el('div', 'cd-z-ctl'), zCod = el('div', 'cd-z-cod');
    var cuerpo = el('div', 'cd-cuerpo');
    cuerpo.appendChild(zRej); cuerpo.appendChild(zCtl); cuerpo.appendChild(zCod);
    var marco = el('div', 'cd-marco');
    var rejilla = el('div', 'cd-rejilla');
    rejilla.setAttribute('role', 'grid');
    rejilla.setAttribute('aria-label', 'Cuadrícula de posiciones');
    var sup = sv('svg', { 'class': 'cd-sup', 'aria-hidden': 'true', focusable: 'false' });
    marco.appendChild(rejilla); marco.appendChild(sup);
    zRej.appendChild(marco);
    var codigo = el('div', 'cd-codigo');
    codigo.setAttribute('role', 'region');
    codigo.setAttribute('aria-label', 'Código resumido del recorrido');
    zCod.appendChild(codigo);
    var anuncio = el('p', 'cd-anuncio');
    anuncio.setAttribute('aria-live', 'polite'); anuncio.setAttribute('aria-atomic', 'true');
    vivo.appendChild(barra); vivo.appendChild(cuerpo); vivo.appendChild(anuncio);

    var bReiniciar = boton('Reiniciar'), bAnterior = boton('Anterior'), bSiguiente = boton('Siguiente'),
      bPosicion = boton('Siguiente posición'), bPlay = boton('Reproducir');
    var paso = el('span', 'cd-paso');
    var salto = el('span', 'cd-salto'); salto.setAttribute('aria-hidden', 'true'); bPlay.setAttribute('data-play', '1');
    [bReiniciar, bAnterior, bSiguiente, salto, bPosicion, bPlay, paso].forEach(function (b) { zCtl.appendChild(b); });

    var botonesTam = {}, bSim = null;
    var gTam = el('div', 'cd-grupo');
    gTam.setAttribute('role', 'group'); gTam.setAttribute('aria-label', 'Tamaño');
    gTam.appendChild(el('span', 'cd-etq', 'Tamaño'));
    tamanos.forEach(function (t) {
      var b = boton(String(t), 'cd-num');
      b.setAttribute('aria-label', 'Tamaño ' + t);
      b.addEventListener('click', function () { cambiarTamano(t); });
      botonesTam[t] = b; gTam.appendChild(b);
    });
    barra.appendChild(gTam);
    if (hayRef) {
      bSim = boton('Ver la simetría');
      bSim.setAttribute('aria-pressed', 'false');
      bSim.addEventListener('click', function () { sim = !sim; pintar(false); });
      barra.appendChild(bSim);
    }
    if (colores) {
      var ley = el('ul', 'cd-leyenda');
      ley.setAttribute('aria-label', 'Leyenda de colores');
      var bLey = fig[modo].borde, fLey = fig[modo].rf;
      [['cd-c-fila', 'línea vertical', fLey ? 'Rojo: la fila y su distancia ' + (bLey ? 'al borde de arriba o de abajo' : 'al eje horizontal') + ' (' + NOMBRES.distFila + ').' : 'Rojo: la fila.'],
       ['cd-c-col', 'línea horizontal', 'Azul: la columna y su distancia ' + (bLey ? 'al borde izquierdo o derecho' : 'al eje vertical') + ' (' + NOMBRES.distColumna + ').']].forEach(function (x) {
        var li = el('li', ''), mu = el('span', 'cd-muestra ' + x[0]); mu.setAttribute('aria-hidden', 'true');
        li.appendChild(mu); li.appendChild(document.createTextNode(x[2])); ley.appendChild(li);
      });
      vivo.insertBefore(ley, cuerpo);
    }
    /* Las variables de la fila y de la columna en el código, para iluminarlas (fuera de los comentarios). */
    var VARS_FILA = {}, VARS_COL = {};
    VARS_FILA[NOMBRES.fila] = VARS_FILA[NOMBRES.distFila] = VARS_FILA[NOMBRES.ejeFila] = 1;
    VARS_COL[NOMBRES.columna] = VARS_COL[NOMBRES.distColumna] = VARS_COL[NOMBRES.ejeColumna] = 1;
    var RE_VARS = new RegExp('\\b(' + [NOMBRES.distFila, NOMBRES.distColumna, NOMBRES.ejeFila, NOMBRES.ejeColumna, NOMBRES.fila, NOMBRES.columna].join('|') + ')\\b', 'g');
    function marcarVariables(code) {
      var nodos = [], w = document.createTreeWalker(code, NodeFilter.SHOW_TEXT, null);
      while (w.nextNode()) if (!(w.currentNode.parentNode.closest && w.currentNode.parentNode.closest('.sx-c, .sx-s'))) nodos.push(w.currentNode);
      nodos.forEach(function (t) {
        var txt = t.nodeValue, m, ult = 0, frag = document.createDocumentFragment(), hay = false;
        RE_VARS.lastIndex = 0;
        while ((m = RE_VARS.exec(txt)) !== null) {
          hay = true;
          if (m.index > ult) frag.appendChild(document.createTextNode(txt.slice(ult, m.index)));
          var sp = el('span', 'cd-var ' + (VARS_FILA[m[1]] ? 'cd-c-fila' : 'cd-c-col'), m[1]); sp.setAttribute('data-var', m[1]);
          frag.appendChild(sp); ult = m.index + m[0].length;
        }
        if (!hay) return;
        if (ult < txt.length) frag.appendChild(document.createTextNode(txt.slice(ult)));
        t.parentNode.replaceChild(frag, t);
      });
    }
    /* Las que la cuadrícula enseña en este paso: la fila y la columna marcadas en los bordes y, con la simetría, los ejes y las distancias. */
    function variablesVistas(e, filaAct) {
      var v = {};
      if (filaAct >= 0) v[NOMBRES.fila] = 1;
      if (e.pos) v[NOMBRES.columna] = 1;
      var m = fig[modo];
      if (sim && (m.rf || m.rc)) {
        if (m.rf && !m.borde) v[NOMBRES.ejeFila] = 1;
        if (m.rc && !m.borde) v[NOMBRES.ejeColumna] = 1;
        if (e.pos && m.rf) v[NOMBRES.distFila] = 1;
        if (e.pos && m.rc) v[NOMBRES.distColumna] = 1;
      }
      return v;
    }

    function montar() {
      filas = fig.filas(tamano); cols = fig.columnas(tamano); total = filas * cols;
      tr = trazar(figura, modo, tamano, lenguaje);
      rejilla.textContent = '';
      celdas = []; cabC = []; cabF = [];
      var hdr = el('div', 'cd-cab cd-esq', ''); hdr.setAttribute('aria-hidden', 'true'); rejilla.appendChild(hdr);
      for (var c = 0; c < cols; c++) { var h = el('div', 'cd-cab', String(c)); h.setAttribute('aria-hidden', 'true'); rejilla.appendChild(h); cabC.push(h); }
      for (var f = 0; f < filas; f++) {
        var hf = el('div', 'cd-cab', String(f)); hf.setAttribute('aria-hidden', 'true'); rejilla.appendChild(hf); cabF.push(hf);
        for (var c2 = 0; c2 < cols; c2++) {
          var p = f * cols + c2;
          var d = el('div', 'cd-celda');
          d.setAttribute('role', 'gridcell');
          d.tabIndex = -1;
          d.setAttribute('data-k', String(p));
          (function (pp) { d.addEventListener('click', function () { irAPosicion(pp, false); }); })(p);
          rejilla.appendChild(d); celdas.push(d);
        }
      }
      foco = Math.min(foco, total - 1); if (foco < 0) foco = 0;
      codigo.textContent = '';
      lineasEls = [];
      tr.lineas.forEach(function (l, i) {
        var d = el('div', 'cd-linea' + (l.paso ? ' cd-paso-linea' : ' cd-fija'));
        d.setAttribute('data-i', String(i));
        var nn = el('span', 'cd-num', ''); nn.setAttribute('data-n', String(i + 1)); nn.setAttribute('aria-hidden', 'true');
        d.appendChild(nn);
        var ff = el('span', 'cd-flecha', ''); ff.setAttribute('aria-hidden', 'true');
        d.appendChild(ff);
        var cd = el('code', 'cd-texto');
        var sangria = l.texto.length - l.texto.replace(/^ +/, '').length + 4;
        cd.style.paddingLeft = sangria + 'ch'; cd.style.textIndent = '-' + sangria + 'ch';
        colorear(l.texto, cd, lenguaje);
        if (colores) marcarVariables(cd);
        d.appendChild(cd);
        codigo.appendChild(d);
        lineasEls.push(d);
      });
      plegadoDep = Plegado(lineasEls, ambitosSangria(tr.lineas.map(function (l) { return l.texto; })),
        function (i) { return tr.lineas[i].texto; },
        function (linea, boton) { linea.insertBefore(boton, linea.firstChild); },
        function () { marcaDentro(); });
      lineasEls.forEach(function (l) { if (!l.querySelector('.amb-flecha')) { var h = el('span', 'amb-hueco', ''); h.setAttribute('aria-hidden', 'true'); l.insertBefore(h, l.firstChild); } });
      medir();
    }

    function medir() {
      var ancho = raiz.clientWidth || 0, disp = Math.min(ancho > 700 ? ancho * 0.5 : ancho, 480);
      var cel = disp ? Math.floor((disp - cab) / cols) : 40;
      celda = Math.max(22, Math.min(46, cel));
      cab = celda < 30 ? 24 : 30;
      rejilla.style.setProperty('--cd-celda', celda + 'px');
      rejilla.style.setProperty('--cd-cab', cab + 'px');
      rejilla.style.gridTemplateColumns = cab + 'px repeat(' + cols + ', ' + celda + 'px)';
      rejilla.style.gridTemplateRows = cab + 'px repeat(' + filas + ', ' + celda + 'px)';
      rejilla.style.fontSize = Math.max(13, Math.round(celda * 0.38)) + 'px';
      var w = cab + cols * celda, h = cab + filas * celda;
      sup.setAttribute('width', w); sup.setAttribute('height', h);
      sup.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      pintarSuperposicion();
    }

    function est() { return tr.estados[k]; }

    function pintarSuperposicion() {
      var m = fig[modo];
      sup.textContent = '';
      if (!sim || !(m.rf || m.rc)) return;
      var w = cab + cols * celda, h = cab + filas * celda;
      var x0 = cab, y0 = cab;
      var cF = colores ? ' cd-c-fila' : '', cC = colores ? ' cd-c-col' : '';
      if (m.borde) { pintarBorde(m, x0, y0, cF, cC); return; }
      if (m.rc) sup.appendChild(sv('line', { 'class': 'cd-s-eje' + cC, x1: x0 + cols * celda / 2, y1: y0 - 6, x2: x0 + cols * celda / 2, y2: h }));
      if (m.rf) sup.appendChild(sv('line', { 'class': 'cd-s-eje' + cF, x1: x0 - 6, y1: y0 + filas * celda / 2, x2: w, y2: y0 + filas * celda / 2 }));
      var e = est();
      if (e.pos) {
        var d = tr.datos[e.pos[0] * cols + e.pos[1]];
        sup.appendChild(sv('rect', { 'class': 'cd-s-anillo', x: x0 + d.columna * celda + 3, y: y0 + d.fila * celda + 3, width: celda - 6, height: celda - 6 }));
        /* La distancia: una línea del eje a la posición, con su número en el centro; si es 0, el número va sobre la línea del eje */
        var px = x0 + (d.columna + .5) * celda, py = y0 + (d.fila + .5) * celda, ex = x0 + cols * celda / 2, ey = y0 + filas * celda / 2;
        var dista = function (x1, y1, x2, y2, n, c) {
          if (n) sup.appendChild(sv('line', { 'class': 'cd-s-dist' + c, x1: x1, y1: y1, x2: x2, y2: y2 }));
          var tx = sv('text', { 'class': 'cd-s-dist-n' + c, x: (x1 + x2) / 2, y: (y1 + y2) / 2 });
          tx.textContent = String(n); sup.appendChild(tx);
        };
        if (m.rc) dista(ex, py, px, py, d.distColumna, cC);
        if (m.rf && (d.distFila || d.distColumna)) dista(px, ey, px, py, d.distFila, cF);
      }
    }

    /* Figura 17: sin ejes. La distancia va del borde más cercano a la posición: una línea de tantas celdas como dice,
       con su número en el centro; si es 0, el número va sobre el borde. */
    function pintarBorde(m, x0, y0, cF, cC) {
      var e = est();
      if (!e.pos) return;
      var d = tr.datos[e.pos[0] * cols + e.pos[1]];
      sup.appendChild(sv('rect', { 'class': 'cd-s-anillo', x: x0 + d.columna * celda + 3, y: y0 + d.fila * celda + 3, width: celda - 6, height: celda - 6 }));
      var px = x0 + (d.columna + .5) * celda, py = y0 + (d.fila + .5) * celda;
      var izq = d.columna <= cols - 1 - d.columna, arriba = d.fila <= filas - 1 - d.fila;
      var bx = izq ? x0 : x0 + cols * celda, cx = izq ? x0 + d.columna * celda : x0 + (d.columna + 1) * celda;
      var by = arriba ? y0 : y0 + filas * celda, cy = arriba ? y0 + d.fila * celda : y0 + (d.fila + 1) * celda;
      var dista = function (x1, y1, x2, y2, n, c) {
        if (n) sup.appendChild(sv('line', { 'class': 'cd-s-dist' + c, x1: x1, y1: y1, x2: x2, y2: y2 }));
        var tx = sv('text', { 'class': 'cd-s-dist-n' + c, x: (x1 + x2) / 2, y: (y1 + y2) / 2 });
        tx.textContent = String(n); sup.appendChild(tx);
      };
      if (m.rc) dista(bx, py, cx, py, d.distColumna, cC);
      if (m.rf) dista(px, by, px, cy, d.distFila, cF);
    }

    function textoLinea(l) { return l.texto.trim().replace(/\s+/g, ' '); }
    function textoAnuncio(e) {
      var s = 'Paso ' + k + ' de ' + tr.pasos + '. ';
      if (e.linea >= 0) s += 'Línea ' + (e.linea + 1) + ' sin ejecutar: ' + textoLinea(tr.lineas[e.linea]) + '. '; else s += 'El programa ha terminado. ';
      if (e.pos) s += 'Posición: fila ' + e.pos[0] + ', columna ' + e.pos[1] + '.';
      return s;
    }

    function pintar(anunciar) {
      var e = est();
      var w = e.escritas;
      for (var p = 0; p < total; p++) {
        var d = tr.datos[p], c = celdas[p], cls = 'cd-celda', txt = '';
        if (p >= w) cls += ' cd-pend';
        else if (d.pinta) { cls += ' cd-lleno'; txt = '*'; }
        else { cls += ' cd-vacia'; txt = '·'; }
        if (e.pos && e.pos[0] * cols + e.pos[1] === p) cls += ' cd-actual';
        c.className = cls;
        if (c.textContent !== txt) c.textContent = txt;
        c.setAttribute('aria-label', 'Fila ' + d.fila + ', columna ' + d.columna + ': ' + (p >= w ? 'sin escribir' : (d.pinta ? 'escrita' : 'vacía')));
        c.tabIndex = (p === foco) ? 0 : -1;
      }
      var tipoActual = e.linea >= 0 ? tr.lineas[e.linea].tipo : null;
      var filaAct = e.vars.fila !== null && tipoActual !== null && tipoActual !== 'for-fila' ? e.vars.fila : -1;
      var colAct = e.pos ? e.vars.columna : -1;
      cabF.forEach(function (h, i) { h.className = 'cd-cab' + (i === filaAct ? ' cd-cab-act' + (colores ? ' cd-c-fila' : '') : ''); });
      cabC.forEach(function (h, i) { h.className = 'cd-cab' + (i === colAct ? ' cd-cab-act' + (colores ? ' cd-c-col' : '') : ''); });
      if (colores) {
        var vistas = variablesVistas(e, filaAct);
        codigo.querySelectorAll('.cd-var').forEach(function (x) { x.classList.toggle('cd-var-on', !!vistas[x.getAttribute('data-var')]); });
      }
      tamanos.forEach(function (t) { botonesTam[t].setAttribute('aria-pressed', t === tamano ? 'true' : 'false'); });
      if (bSim) bSim.setAttribute('aria-pressed', sim ? 'true' : 'false');
      bAnterior.setAttribute('aria-disabled', k <= 0 ? 'true' : 'false');
      bSiguiente.setAttribute('aria-disabled', k >= tr.pasos ? 'true' : 'false');
      bPosicion.setAttribute('aria-disabled', k >= tr.pasos ? 'true' : 'false');
      bReiniciar.setAttribute('aria-disabled', k === 0 ? 'true' : 'false');
      paso.textContent = 'Paso ' + k + ' de ' + tr.pasos;
      var lineas = codigo.children, marcada = null;
      for (var i = 0; i < lineas.length; i++) {
        var on = i === e.linea;
        var cl = lineas[i].classList;
        cl.add('cd-linea'); cl.toggle('cd-paso-linea', !!tr.lineas[i].paso); cl.toggle('cd-fija', !tr.lineas[i].paso); cl.toggle('cd-marcada', on);
        var ffl = lineas[i].querySelector('.cd-flecha');
        if (on) ffl.setAttribute('data-on', '1'); else ffl.removeAttribute('data-on');
        if (on) { lineas[i].setAttribute('aria-current', 'step'); marcada = lineas[i]; } else lineas[i].removeAttribute('aria-current');
      }
      pintarSuperposicion();
      if (anunciar) anuncio.textContent = textoAnuncio(e);
    }

    function pausar(anunciar) {
      if (timer) { clearInterval(timer); timer = null; }
      bPlay.textContent = 'Reproducir';
      anuncio.setAttribute('aria-live', 'polite');
      if (anunciar) pintar(true);
    }
    function marcaDentro() {
      lineasEls.forEach(function (l) { l.classList.remove('contiene-marca'); });
      var e = tr && tr.estados[k];
      if (!e || e.linea < 0 || !plegadoDep) return;
      var quien = plegadoDep.ocultaQuien(e.linea);
      if (quien !== null) lineasEls[quien].classList.add('contiene-marca');
    }
    function ir(n, anunciar) {
      k = Math.max(0, Math.min(tr.pasos, n));
      var e0 = tr.estados[k];
      if (e0.linea >= 0 && plegadoDep) plegadoDep.desplegarPara(e0.linea);
      pintar(anunciar !== false); marcaDentro();
    }
    function reiniciar() { pausar(false); foco = 0; ir(0, true); }
    function siguiente() { if (k < tr.pasos) { pausar(false); ir(k + 1); } }
    function anterior() { if (k > 0) { pausar(false); ir(k - 1); } }
    function siguientePosicion() {
      if (k >= tr.pasos) return;
      pausar(false);
      var j = k + 1;
      while (j < tr.pasos && tr.estados[j].inicio < 0) j++;
      ir(j);
    }
    function irAPosicion(p, desdeTeclado) {
      pausar(false); foco = p;
      ir(tr.inicios[p]);
      if (desdeTeclado) celdas[p].focus();
    }
    function cambiarTamano(t) {
      var habia = k > 0;
      pausar(false); tamano = t; foco = 0; montar();
      k = 0;
      pintar(false);
      if (habia) anuncio.textContent = 'Has cambiado el tamaño a ' + t + ': el recorrido vuelve al principio.';
    }
    function reproducir() {
      if (timer) { pausar(true); return; }
      if (k >= tr.pasos) k = 0;
      anuncio.setAttribute('aria-live', 'off');
      bPlay.textContent = 'Pausa';
      timer = setInterval(function () {
        if (k < tr.pasos) { k++; var ea = tr.estados[k]; if (ea.linea >= 0) plegadoDep.desplegarPara(ea.linea); pintar(false); marcaDentro(); }
        if (k >= tr.pasos) pausar(true);
      }, reducido ? 900 : 450);
      if (k < tr.pasos) { k++; var eb = tr.estados[k]; if (eb.linea >= 0) plegadoDep.desplegarPara(eb.linea); pintar(false); marcaDentro(); }
    }

    bReiniciar.addEventListener('click', reiniciar);
    bAnterior.addEventListener('click', anterior);
    bSiguiente.addEventListener('click', siguiente);
    bPosicion.addEventListener('click', siguientePosicion);
    bPlay.addEventListener('click', reproducir);

    rejilla.addEventListener('keydown', function (ev) {
      var t = ev.target;
      if (!t || t.getAttribute('role') !== 'gridcell') return;
      var p = parseInt(t.getAttribute('data-k'), 10), f = Math.floor(p / cols), c = p % cols, n = null;
      if (ev.key === 'ArrowRight') n = f * cols + Math.min(c + 1, cols - 1);
      else if (ev.key === 'ArrowLeft') n = f * cols + Math.max(c - 1, 0);
      else if (ev.key === 'ArrowDown') n = Math.min(f + 1, filas - 1) * cols + c;
      else if (ev.key === 'ArrowUp') n = Math.max(f - 1, 0) * cols + c;
      else if (ev.key === 'Home') n = f * cols;
      else if (ev.key === 'End') n = f * cols + cols - 1;
      else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); irAPosicion(p, true); return; }
      if (n != null) { ev.preventDefault(); foco = n; celdas.forEach(function (x, i) { x.tabIndex = i === n ? 0 : -1; }); celdas[n].focus(); }
    });
    vivo.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { reiniciar(); }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { if (!es[0].isIntersecting && timer) pausar(true); }).observe(raiz);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden && timer) pausar(true); });
    if ('ResizeObserver' in window) {
      var ult = 0;
      new ResizeObserver(function () { var w = raiz.clientWidth; if (w !== ult && cols) { ult = w; medir(); } }).observe(raiz);
    }

    var viejo = raiz.querySelector('.cuadricula-vivo');
    if (viejo) viejo.remove();
    raiz.appendChild(vivo);
    raiz.classList.add('cd-js');
    montar();
    k = 0;
    pintar(false);
  }

  function iniciar(raizDoc) {
    if (!raizDoc || !raizDoc.querySelectorAll) raizDoc = document;
    iniciarPlegadoCodigo(raizDoc);
    var raices = (raizDoc && raizDoc.querySelectorAll ? raizDoc : document).querySelectorAll('.cuadricula[data-figura]');
    if (!('IntersectionObserver' in window)) { for (var q = 0; q < raices.length; q++) Instancia(raices[q]); return; }
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { obs.unobserve(e.target); Instancia(e.target); } });
    }, { rootMargin: '300px' });
    for (var q = 0; q < raices.length; q++) obs.observe(raices[q]);
  }

  /* La copia guardada por las herramientas del documento sale sin el diagrama vivo: queda la figura fija. */
  (window.alCopiarDocumento = window.alCopiarDocumento || []).push(function (c) {
    if (!c || !c.querySelectorAll) return;
    c.querySelectorAll('.cuadricula-vivo').forEach(function (x) { x.remove(); });
    c.querySelectorAll('.cuadricula.cd-js').forEach(function (x) { x.classList.remove('cd-js'); });
    c.querySelectorAll('.fb-nav').forEach(function (x) { x.remove(); });
    c.querySelectorAll('.fb-aviso').forEach(function (x) { x.remove(); });
    if (c.classList) c.classList.remove('fb-activo');
    c.querySelectorAll('.cm .amb-flecha, .fragmento .amb-flecha').forEach(function (x) { x.remove(); });
    c.querySelectorAll('.cm-l.oculta, .fr-l.oculta').forEach(function (x) { x.classList.remove('oculta'); x.removeAttribute('aria-hidden'); });
    c.querySelectorAll('.cm-l.plegado, .fr-l.plegado').forEach(function (x) { x.classList.remove('plegado'); });
    c.querySelectorAll('[data-plegable]').forEach(function (x) { x.removeAttribute('data-plegable'); x.classList.remove('con-ambitos'); });
  });

  /* ---- Botones flotantes: «Ir a una sección» (panel con las secciones del documento) e «Ir arriba». Componente propio, prefijo fb-. ---- */
  var fbEstado = { activo: false, obs: null };
  function fbBarra() {
    var e = document.elementFromPoint(Math.round(window.innerWidth / 2), 2), y = 0;
    while (e && e !== document.documentElement) {
      var cs = getComputedStyle(e);
      if (cs.position === 'fixed') { y = Math.max(y, e.getBoundingClientRect().bottom); break; }
      e = e.parentElement;
    }
    return y || 56;
  }
  function fbQuitar() {
    document.querySelectorAll('.fb-nav').forEach(function (x) { x.remove(); });
    document.documentElement.classList.remove('fb-activo');
  }
  function iniciarNavegacion() {
    fbQuitar();
    var secs = Array.prototype.slice.call(document.querySelectorAll('details.seccion[id]'));
    if (!secs.length) return;
    var nav = el('nav', 'fb-nav'); nav.setAttribute('aria-label', 'Navegación del documento');
    var panel = el('div', 'fb-panel'); panel.id = 'fb-panel'; panel.hidden = true;
    var lista = el('ol', 'fb-lista'); lista.setAttribute('aria-label', 'Secciones');
    secs.forEach(function (d) {
      var h2 = d.querySelector('summary h2'); if (!h2) return;
      var num = h2.querySelector('.seccion-numero'), titulo = h2.textContent.replace(num ? num.textContent : '', '').trim();
      var li = el('li', ''), a = el('a', 'fb-enlace');
      a.href = '#' + d.id; a.setAttribute('data-fb', d.id);
      a.appendChild(el('span', 'fb-num', num ? num.textContent.trim() : ''));
      a.appendChild(el('span', 'fb-tit', titulo));
      li.appendChild(a); lista.appendChild(li);
    });
    panel.appendChild(lista);
    function icono(d) {
      var s = sv('svg', { viewBox: '0 0 24 24', width: '24', height: '24', 'aria-hidden': 'true', focusable: 'false' });
      s.appendChild(sv('path', { d: d, fill: 'none', stroke: 'currentColor', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      return s;
    }
    var bSec = el('button', 'fb-btn fb-sec'); bSec.type = 'button';
    bSec.setAttribute('aria-label', 'Ir a una sección'); bSec.setAttribute('aria-expanded', 'false'); bSec.setAttribute('aria-controls', 'fb-panel');
    bSec.appendChild(icono('M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01'));
    var bArr = el('button', 'fb-btn fb-arriba'); bArr.type = 'button'; bArr.setAttribute('aria-label', 'Ir arriba');
    bArr.appendChild(icono('M12 19V5M5 12l7-7 7 7'));
    nav.appendChild(panel); nav.appendChild(bSec); nav.appendChild(bArr);
    document.body.appendChild(nav);
    document.documentElement.classList.add('fb-activo');
    var movimiento = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; };
    function abrir(on) {
      panel.hidden = !on; bSec.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) {
        marcar();
        var act = lista.querySelector('[aria-current]') || lista.querySelector('a'); if (act) act.scrollIntoView({ block: 'nearest' });
      }
    }
    function marcar() {
      var b = fbBarra() + 80, cur = null;
      secs.forEach(function (d) { if (d.getBoundingClientRect().top <= b) cur = d.id; });
      lista.querySelectorAll('a').forEach(function (a) {
        if (a.getAttribute('data-fb') === cur) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    function arriba() { var alto = window.scrollY > 200; bArr.classList.toggle('fb-oculto', !alto); if (!alto && document.activeElement === bArr) bSec.focus(); }
    bSec.addEventListener('click', function () { abrir(panel.hidden); });
    bArr.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: movimiento() });
      bSec.focus({ preventScroll: true });
    });
    lista.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('a.fb-enlace') : null; if (!a) return;
      ev.preventDefault();
      var d = document.getElementById(a.getAttribute('data-fb')); if (!d) return;
      d.open = true; abrir(false);
      var destino = function () { return Math.max(0, window.scrollY + d.getBoundingClientRect().top - fbBarra()); };
      window.scrollTo({ top: destino(), behavior: movimiento() });
      /* Al montarse los componentes de más arriba cambian las alturas: se vuelve a ajustar cuando termina el desplazamiento. */
      var vueltas = 0, quieto = 0, parar = function () { clearInterval(iv); ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { window.removeEventListener(t, parar, true); }); };
      var iv = setInterval(function () {
        vueltas++; var dif = Math.abs(window.scrollY - destino());
        if (dif > 2 && vueltas > 3) window.scrollTo({ top: destino(), behavior: 'auto' });
        quieto = dif <= 2 ? quieto + 1 : 0;
        if (vueltas > 20 || (vueltas > 4 && quieto >= 6)) parar();
      }, 200);
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { window.addEventListener(t, parar, true); });
      var h = d.querySelector('summary h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    });
    nav.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !panel.hidden) { ev.stopPropagation(); abrir(false); bSec.focus(); }
    });
    document.addEventListener('keydown', function onKey(ev) {
      if (!document.body.contains(nav)) { document.removeEventListener('keydown', onKey); return; }
      if (ev.key === 'Escape' && !panel.hidden) { abrir(false); bSec.focus(); }
    });
    document.addEventListener('mousedown', function onFuera(ev) {
      if (!document.body.contains(nav)) { document.removeEventListener('mousedown', onFuera); return; }
      if (!panel.hidden && !nav.contains(ev.target)) abrir(false);
    });
    document.addEventListener('touchstart', function onToque(ev) {
      if (!document.body.contains(nav)) { document.removeEventListener('touchstart', onToque); return; }
      if (!panel.hidden && !nav.contains(ev.target)) abrir(false);
    }, { passive: true });
    window.addEventListener('scroll', function onScroll() {
      if (!document.body.contains(nav)) { window.removeEventListener('scroll', onScroll); return; }
      arriba(); if (!panel.hidden) marcar();
    }, { passive: true });
    arriba();
  }


  /* ---- Pie: las dos direcciones de GitHub pasan a ser enlaces (el pie del generador solo admite texto). Se hace con el DOM y una sola vez por párrafo. ---- */
  var PIE_DIRS = ['github.com/jumibot/tutoriales_programacion', 'github.com/jumibot/SoftwareFactory'];
  function iniciarPie(raiz) {
    var ps = (raiz && raiz.querySelectorAll ? raiz : document).querySelectorAll('p');
    Array.prototype.forEach.call(ps, function (p) {
      if (p.textContent.indexOf('Hecho con mi Software Factory') < 0) return;
      var nodos = [], w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { if (!(n.parentElement && n.parentElement.closest('a'))) nodos.push(n); }
      nodos.forEach(function (t) {
        var texto = t.nodeValue, hallado = null;
        PIE_DIRS.forEach(function (d) { var i = texto.indexOf(d); if (i >= 0 && (hallado === null || i < hallado.i)) hallado = { i: i, d: d }; });
        if (!hallado) return;
        var antes = texto.slice(0, hallado.i), despues = texto.slice(hallado.i + hallado.d.length);
        var a = document.createElement('a'); a.href = 'https://' + hallado.d; a.target = '_blank'; a.rel = 'noopener'; a.className = 'externo pie-enlace';
        a.appendChild(document.createTextNode(hallado.d));
        var padre = t.parentNode;
        if (antes) padre.insertBefore(document.createTextNode(antes), t);
        padre.insertBefore(a, t);
        var resto = document.createTextNode(despues); padre.insertBefore(resto, t); padre.removeChild(t);
        if (despues) { PIE_DIRS.forEach(function () {}); iniciarPieNodo(resto); }
      });
    });
  }
  function iniciarPieNodo(t) {
    var texto = t.nodeValue;
    for (var k = 0; k < PIE_DIRS.length; k++) {
      var i = texto.indexOf(PIE_DIRS[k]); if (i < 0) continue;
      var antes = texto.slice(0, i), despues = texto.slice(i + PIE_DIRS[k].length);
      var a = document.createElement('a'); a.href = 'https://' + PIE_DIRS[k]; a.target = '_blank'; a.rel = 'noopener'; a.className = 'externo pie-enlace';
      a.appendChild(document.createTextNode(PIE_DIRS[k]));
      var padre = t.parentNode;
      if (antes) padre.insertBefore(document.createTextNode(antes), t);
      padre.insertBefore(a, t);
      var resto = document.createTextNode(despues); padre.insertBefore(resto, t); padre.removeChild(t);
      if (despues) iniciarPieNodo(resto);
      return;
    }
  }

  /* ---- Lenguaje del código: Python o C++. Lo que solo vale para uno lleva .solo-py o .solo-cpp, y la hoja de estilos
     oculta el otro según data-lenguaje en <html>. Sin JavaScript no hay atributo: se ve Python y no sale el selector.
     Al abrir, Python; después, el último elegido, recordado en el navegador. ---- */
  var LEN_CLAVE = 'bucles-anidados-lenguaje', LEN_NOMBRES = { py: 'Python', cpp: 'C++' };
  function lenguajeActual() { return document.documentElement.getAttribute('data-lenguaje') === 'cpp' ? 'cpp' : 'py'; }
  function lenguajeGuardado() { try { return localStorage.getItem(LEN_CLAVE) === 'cpp' ? 'cpp' : 'py'; } catch (e) { return 'py'; } }
  function ponerLenguaje(len, guardar) {
    document.documentElement.setAttribute('data-lenguaje', len);
    if (avisoEl) avisoEl.hidden = true;      // el aviso de descarga abierto enlaza al programa del otro lenguaje: se cierra
    if (guardar) { try { localStorage.setItem(LEN_CLAVE, len); } catch (e) { /* sin almacenamiento: vale para esta visita */ } }
    document.querySelectorAll('.lenguaje-op').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lenguaje') === len ? 'true' : 'false'); });
  }
  /* Mientras se adapta el documento: en C++, cada sección sin nada propio de C++ lo dice al principio. */
  function avisosLenguaje(raizDoc) {
    var r = raizDoc && raizDoc.querySelectorAll ? raizDoc : document;
    var secs = r.matches && r.matches('details.seccion') ? [r] : Array.prototype.slice.call(r.querySelectorAll('details.seccion'));
    secs.forEach(function (sec) {
      var cuerpo = sec.querySelector('.seccion-cuerpo');
      if (!cuerpo || sec.querySelector('.solo-cpp') || cuerpo.querySelector('.lenguaje-aviso')) return;
      var p = el('p', 'lenguaje-aviso solo-cpp', 'Esta figura aún no está en C++: su código y sus explicaciones siguen en Python.');
      p.setAttribute('role', 'note');
      cuerpo.insertBefore(p, cuerpo.firstChild);
    });
  }
  function iniciarLenguaje() {
    /* En la portada, bajo el título y el lema; si no hay portada, donde estaba, en los avisos de «Antes de empezar». */
    var sitio = document.querySelector('.portada .portada-dentro') || document.querySelector('.avisos-globales');
    if (sitio && !document.querySelector('.lenguaje-sel')) {
      var caja = el('div', 'lenguaje-sel');
      caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Lenguaje del código');
      caja.appendChild(el('span', 'lenguaje-etq', 'Lenguaje del código'));
      ['py', 'cpp'].forEach(function (len) {
        var b = boton(LEN_NOMBRES[len], 'lenguaje-op'); b.setAttribute('data-lenguaje', len);
        b.addEventListener('click', function () { ponerLenguaje(len, true); });
        caja.appendChild(b);
      });
      if (sitio.classList.contains('portada-dentro')) caja.classList.add('lenguaje-portada');
      sitio.appendChild(caja);
    }
    avisosLenguaje(document);
    ponerLenguaje(lenguajeGuardado(), false);
  }
  /* La copia guardada sale sin el selector ni los avisos (los vuelve a poner el script) y, sin JavaScript, en Python. */
  (window.alCopiarDocumento = window.alCopiarDocumento || []).push(function (c) {
    if (!c || !c.querySelectorAll) return;
    c.querySelectorAll('.lenguaje-sel, .lenguaje-aviso').forEach(function (x) { x.remove(); });
    if (c.removeAttribute) c.removeAttribute('data-lenguaje');
    var h = c.querySelector && c.querySelector('html'); if (h) h.removeAttribute('data-lenguaje');
  });
  (window.sfAlActualizar = window.sfAlActualizar || []).push({ nombre: 'lenguaje', reiniciar: function (nueva) { avisosLenguaje(nueva); } });

  (window.sfAlActualizar = window.sfAlActualizar || []).push({ nombre: 'cuadricula', reiniciar: function (nueva) { iniciar(nueva); } });
  (window.sfAlActualizar = window.sfAlActualizar || []).push({ nombre: 'pie', reiniciar: function (nueva) { iniciarPie(nueva); } });
  (window.sfAlActualizar = window.sfAlActualizar || []).push({ nombre: 'navegacion', reiniciar: function () { iniciarNavegacion(); } });

  window.sfCuadricula = { calcular: calcular, trazar: trazar, ejecuciones: ejecuciones, iniciar: iniciar,
    figuras: function () { return Object.keys(FIGURAS); }, nombres: NOMBRES, ambitosSangria: ambitosSangria };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { iniciarLenguaje(); iniciar(); iniciarNavegacion(); iniciarPie(); }); else { iniciarLenguaje(); iniciar(); iniciarNavegacion(); iniciarPie(); }
})();
