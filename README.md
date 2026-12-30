# GelQuant v0.1.1

Aplicación de investigación para cuantificar manchas de gel y dot blots con ROI completa y geometría constante. Inspirada en el flujo de trabajo de LFQuant; no requiere servidor, dependencias externas ni conexión a internet.

Esta revisión actualiza la paleta a rosa y rojo y simplifica los encabezados y amplía la interfaz a seis idiomas. El método de cuantificación no cambia.

## Abrir el programa

- La descarga **GelQuant-v0.1.1.html** es independiente: ábrela con un navegador moderno.
- En la distribución ZIP, extrae el contenido y abre **index.html**. Para publicar en GitHub Pages, sube el contenido extraído a la raíz del repositorio (incluida la carpeta `src/`) y activa Pages para esa rama. No hay paso de compilación.
- Pulsa **Instrucciones** para ver la guía ilustrada, en inglés, español, portugués, italiano, francés o chino simplificado.

## Flujo de trabajo

1. Carga la imagen de gel original (PNG, JPEG o WebP). Conserva una única exposición y las mismas condiciones de adquisición para cada pareja. El zoom no altera los píxeles medidos.
2. En **Dibujar ROI mayor**, marca la mancha de mayor tamaño. Incluye la mancha completa, también la señal difusa, dejando fuera manchas vecinas. El rectángulo fija el ancho, el alto y el área.
3. En **Colocar copias**, pulsa el centro de las otras manchas: el programa duplica la geometría exactamente. Si están regularmente espaciadas, selecciona la primera, indica el número total y usa **Distribuir fila**, pulsando el centro de la última. 
4. Usa **Mover / seleccionar** para ajustar las posiciones sin cambiar su área (flechas: 1 píxel; Mayús+flechas: 5 píxeles). Si falta área en alguna mancha, redefine el tamaño mediante **Aplicar a todas**; no hagas una ROI distinta para cada mancha.
5. Asigna cada stock y sobrenadante al mismo identificador de pareja. La asignación alterna inicial es solo una comodidad: revisa siempre las etiquetas y corrige si la disposición de la imagen es distinta. Se pueden usar varios identificadores y la categoría Otra.
6. Comprueba las franjas de fondo y los avisos. Ajusta la separación y altura de fondo evitando señal real, o selecciona fondo manual. Exporta Excel (.xlsx), CSV, imagen anotada (.png) o sesión (.json).

## Qué se cuantifica

Se incluyen todos los píxeles del rectángulo, sin umbral ni segmentación de núcleos. Cada ROI de una imagen utiliza exactamente el mismo número N de píxeles. En escala de grises, G = redondeo(0,299 R + 0,587 G + 0,114 B). Intensidad I = 255 − G para manchas oscuras o I = G para manchas brillantes; también se puede elegir un canal RGB. 

- Señal bruta = suma de I dentro de la ROI.
- Fondo = mediana de I de las franjas seleccionadas, excluyendo las ROIs. Por defecto, la mediana es común al stock y al sobrenadante de cada pareja. Alternativamente, fondo local individual, fondo manual común o sin corrección.
- Señal neta = señal bruta − N × fondo.
- Señal residual (%) = 100 × señal neta sobrenadante / señal neta stock.
- Unión aparente (%) = 100 − señal residual (%). Se trata de una estimación relativa a la señal de imagen, no una medición directa de la fracción química unida.

El porcentaje solo se calcula para una pareja completa con geometría compatible, sin solapes, con fondo disponible (si se seleccionó corrección), stock positivo y sobrenadante no negativo. No se fuerza a cero ningún resultado negativo. Si la señal del sobrenadante supera a la del stock, se conserva la unión aparente negativa y aparece una advertencia. También se avisa de posibles saturaciones (≥1 % de los píxeles con intensidad >250), señales débiles y fondos insuficientes o recortados. Las advertencias no sustituyen la revisión de la imagen.

## Exportación y reproducibilidad

El Excel tiene tres hojas: parejas (porcentajes), manchas (coordenadas en píxeles, geometría, fondo, intensidades y alertas) y método. Los porcentajes se guardan como números en escala 0–100; por ejemplo, 75 representa 75 %. El CSV en español, portugués, italiano y francés usa punto y coma y coma decimal; inglés y chino simplificado usan coma como separador y punto decimal. La sesión guarda las imágenes decodificadas en PNG, geometría, nombres, ajustes y asignaciones; guárdala si quieres seguir trabajando después. La imagen anotada es solo para documentar las ROIs, no para reanalizar intensidades.

Para comparar imágenes, mantén resolución, exposición, condiciones de adquisición y área física equivalentes; reutilizar el tamaño en píxeles no garantiza equivalencia cuando cambia la resolución. Una cuantificación válida requiere imágenes no saturadas y una respuesta en rango lineal. La interpretación como porcentaje de unión requiere que las señales sean proporcionales a la cantidad de analito y que las cantidades, volúmenes o diluciones comparados sean equivalentes (o corregidos por separado).

## Límites

- Lectura mediante Canvas del navegador (RGB de 8 bits por canal, decodificación del navegador). No admite directamente TIFF ni datos originales de 16 bits. Evita capturas comprimidas y cambios de contraste.
- Hasta 15 imágenes, 25 millones de píxeles por imagen, lado máximo de 16.384 píxeles, 64 millones de píxeles por sesión y 60 manchas por imagen. Imágenes grandes pueden requerir mucha memoria.
- Procesamiento local. No se transmiten imágenes ni resultados. La sesión se descarga al dispositivo; no se guarda automáticamente.
- Prototipo de investigación; no validado analíticamente ni destinado al diagnóstico clínico. Antes de usar en una publicación, contrasta con ImageJ u otro método de referencia usando datos experimentales originales y documenta adquisición, ROI y corrección de fondo.

## Tests

Con Node.js 18 o posterior, ejecuta `node test.mjs` en la carpeta extraída. Prueba geometría, cuantificación, fondo, alertas y exportación con datos artificiales de resultado conocido.

## English summary

Load an image, draw one full rectangular reference ROI around the largest spot, place identical copies on every other spot and adjust their positions without resizing. Assign stock and supernatant to matching pair IDs, verify background and warning flags, and export the complete integrated signal, residual signal and apparent binding percentages to Excel or CSV. English is the default language. The illustrated guide, interface and export labels are also available in Spanish, Portuguese, Italian, French and Simplified Chinese. The app runs offline using 8-bit browser-decoded images. Validate against experimental reference data before publication; do not use for clinical diagnosis.

The workbook export workflow follows LFQuant; the LFQuant MIT notice is retained in THIRD_PARTY_NOTICE.txt.
