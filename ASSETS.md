# Ресурсы и лицензии

Исходный выпуск игры — v34, SHA-256 исходного автономного HTML `b3f2d658f0f3c9fd7cb13ad2caeea4ce04de08c7eaa90bd9a959e9181259a8a4`. В этой редакции сохранены игровые улицы, маршруты, здания и действия v34. Медиа подготовлены для этой редакции. Условия для оригинального кода и ресурсов игры приведены в [LICENSE](LICENSE).

| Ресурсы | Происхождение |
|---|---|
| `src/assets/guide-*.jpg` | Пять новых кадров из локально отрисованной игры. Используются в меню и прогулке без WebGL. |
| `chalk-hills.png`, `tree-*.png`, `fir-*.png`, `palace-relief.png` | Оригинальные иллюстрации для дальнего рельефа, деревьев и фронтона ДК. Генератор и параметры в [src/generate_media.py](src/generate_media.py). |
| `src/assets/*.wav` | Девять оригинальных инструментальных тем и сигналов, синтезированных локально. Пять тем для прогулки, отдельные темы леса, барда и поездки, короткий сигнал лесного задания. Реплики задания показываются текстом. Партитуры и синтез в [src/generate_media.py](src/generate_media.py). |
| Фасады сельских домов на Ленина и лесной проводник | Модели и материалы собраны из примитивов и рисуемых текстур в [src/game.js](src/game.js). |

## Карта и движок

- Геометрия игровой карты адаптирована из данных © OpenStreetMap contributors по ODbL 1.0. Основные таблицы лежат в [src/world-data.js](src/world-data.js), дополнительная геометрия — в [src/game.js](src/game.js). Атрибуция видна на стартовом экране, в атласе и в разделе лицензий. [OpenStreetMap и авторские права](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- Для числовых сеток высот сохранена атрибуция Mapzen / SRTM из v34. [Атрибуция Mapzen](https://github.com/tilezen/joerd/blob/master/docs/attribution.md#srtm)
- Three.js r160 © 2010–2023 Three.js Authors поставляется локально и совпадает с библиотекой в v34. Полный текст MIT лежит в [vendor/LICENSE](vendor/LICENSE). Сборщик копирует его в `build/site/THREE-LICENSE.txt` и включает в автономный HTML. [Лицензия Three.js r160](https://github.com/mrdoob/three.js/blob/r160/LICENSE)

## Сборка

`python3 scripts/build.py` создаёт `build/site/index.html` с локальными ресурсами рядом и `build/shebekino.html` со встроенными ресурсами. Сборка использует готовые файлы в `src/assets` и стандартную библиотеку Python. Для повторной генерации иллюстраций и WAV запусти `python3 src/generate_media.py` с установленным Pillow.
