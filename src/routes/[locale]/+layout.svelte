<script>
  import GlobalLayout from '$lib/layouts/GlobalLayout.svelte';
  export let data;
</script>
<GlobalLayout locale={data.locale}><slot /></GlobalLayout>
