<script lang="ts">
  import { paint, type Print } from './landscape.js';
  let {
    print,
    width = 1200,
    decorative = false,
  }: { print: Print; width?: number; decorative?: boolean } = $props();
  let canvas: HTMLCanvasElement;
  $effect(() => {
    paint(canvas, print);
  });
</script>

<canvas
  bind:this={canvas}
  {width}
  height={(width * 2) / 3}
  aria-hidden={decorative}
  aria-label={`${print.name}, layered mountains ${print.reflection ? 'reflected in a lake' : 'and pine forests'} in the ${print.palette} palette`}
></canvas>

<style>
  canvas {
    display: block;
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 3/2;
  }
</style>
