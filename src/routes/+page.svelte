<script>
    import { authClient } from "#lib/auth.client.ts";

    async function signIn() {
        await authClient.signIn.social({
            provider: "vercel",
            callbackURL: "/todos"
        });
    }
</script>

<div class="hero is-fullheight has-background-light">
    <div class="hero-body">
        <div class="container has-text-centered">

            <h1 class="title is-1 has-text-dark mb-5">
                Hi, Please do things i am begging you
            </h1>

            <button
                onclick={signIn}
                class="button is-primary is-large is-outlined is-rounded"
            >
                Sign In
            </button>

        </div>
    </div>
</div>