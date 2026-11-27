# TSCAD

Constructive Solid Geometry (CSG) using Signed Distance Functions (SDF) and Typescript

## Features

- Language support / coder friendly - I want a 3D modeling tool similar to openscad, but with a full language tools, IDE, etc for easy coding. This is why typescript is my first choice.
- Implicit Functions - The other aspect that peaked my interest is ImplicitCAD. I was impressed with the elegance in the maths. Haskell is an awesome language and i would recommend anyone learn it, however IDE support was still missing at the time of this writing.
- Rounded Union - I always felt this was missing in Openscad, and was a major driver for me to find my own solution. With SDF this is very easy to implement.
- Version Control - using code has other major advantages like version control and diff's.
- exports to OBJ file format. I was able to export STL (ascii) initially, but it turns out that OBJ was even easier and gave smaller file sizes.

## Cons

- 3D mesh files are ugly!!! Why is it that the viewer renders a sharp image but the obj file is so imprecise? Unfortunately this is the downfall of using SDF, It is very easy for the ray marcher algorithm but very difficult to get out polygons. If anyone has the perfect solution it would be used in MRI imaging and other multi-million dollar systems.

## Setup

```sh
git clone https://github.com/richardwa/tscad.git
bun install
```

## Start viewer http://localhost:5173/raymarch/sample.ts

```sh
bun start
```

## Build static demo

Compiles the app and all project files into [docs/demo](https://richardwa.github.io/tscad/demo). The demo uses hash
routes (`#/raymarch/sample.ts`) and needs no server API.

```sh
bun run build-demo
```

## write to obj file

```sh
bun run render ./projects/sample.ts
```

## CSG Functions

- These were mostly implemented using Inigo's site and examples. It is a joy at how wonderful and simple these functions are.
- boolean operations: union, diff, intersect
- extrusions: extrude, revolve, mirror, tile
- manipulations: translate, rotate, scale
- 3D primitives: cube, sphere, cylinder
- 2D primitives: square, circle, regular polygons, arbitary polygons
- core CSG library is implemented in typescript and webgl (glsl)

## Implicit Surface Extraction - Dual Marching Cubes

- large marching bounds - can be large without incurring much cost.
- variable sized cubes. when extracting surface to get a good shape and not spend too much cycles/file size on the flat parts
  ![sphere-cube](./docs/pics/sphere-cube.jpg)
  ![cylinder](./docs/pics/cylinder.png)

- the static demo is just POC, intended use case is use this library in your IDE. You get git versioning, ide type support and interactive preview.
  ![workspace](./docs/pics/workspace.png)

## 3D Printing / Slicing

- while Dual Marching Cubes can produce reasonable high quality models, there are can still be rendering artifacts. To overcome these, we can use the 'slicing' render which gives a solid with holes but should be usable by a slicer. Only downside is to pre-rotate the shape on how it should sit on the bed.

## References

- https://github.com/mikolalysenko/isosurface
- https://www.iquilezles.org/www/articles/distfunctions/distfunctions.htm
  - Inigo has detailed many algorithms for SDF manipulation, I will be implementing alot of these.
  - he also has a nice youtube channel focused on combining graphics and math
- https://shadertoy.com
- http://paulbourke.net/geometry/polygonise/
- https://github.com/colah/ImplicitCAD
- https://github.com/curv3d/curv
- https://www.openscad.org/
- https://openjscad.org/
