<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	$effect(() => {
		if (page.status === 404) {
			goto('/404');
		}
	});
</script>
