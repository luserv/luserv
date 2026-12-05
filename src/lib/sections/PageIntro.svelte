<script lang="ts">
  let { title, intro }: { title: string; intro: string } = $props();
</script>

<header class="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pt-44 text-center md:pt-52">
  <h1 class="text-3xl font-semibold md:text-5xl">{title}</h1>
  <p class="text-trace md:text-xl">{intro}</p>
</header>
