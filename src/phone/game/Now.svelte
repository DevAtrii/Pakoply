<script lang="ts">
  import { cardById } from '../../content/cards';
  import { fairText, rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import { inGame } from '../../engine/game';
  import type { GameEvent, GameView } from '../../engine/types';
  import NoteFan from '../../ui/money/NoteFan.svelte';
  import Art from './Art.svelte';
  import Die from './Die.svelte';
  import { cityAt, playerOf, storyOf, waitingOn } from './logic';
  import Puff from './Puff.svelte';
  import Rider from './Rider.svelte';
  /** What the TV shows right now, retold in one picture and a few words. Results stay secret until the TV has shown them. */
  let { game, you, event }: { game: GameView; you: string; event: GameEvent | null } = $props();

  const PAPER_OPENS = 1500;
  /** In a normal game. */
  const NAKA_FINE = 500;
  const story = $derived(event ? storyOf(event, game, you) : waitingOn(game));
  const who = $derived(playerOf(game, story.who));
  const other = $derived(playerOf(game, story.other ?? null));
  const card = $derived(event?.e === 'card' ? cardById(event.card) : null);
  const skin = $derived(event?.e === 'dice' ? event.skin : game.dice[cityAt(game, who?.tile ?? 0)]);
  /** The dice stay on show while the vehicle drives. */
  let thrown = $state.raw<Extract<GameEvent, { e: 'dice' }> | null>(null);
  let opened = $state(false);
  $effect(() => {
    opened = false;
    if (event?.e === 'dice') thrown = event;
    else if (event?.e !== 'move') thrown = null;
    if (event?.e !== 'paper') return;
    const timer = setTimeout(() => (opened = true), PAPER_OPENS);
    return () => clearTimeout(timer);
  });
  const paper = $derived(event?.e === 'paper' && opened ? event.result : null);
  const PAPER = $derived({ free: 'Go free!', fine: `Pay ${rupees(inGame(game, NAKA_FINE))}`, wait: 'Miss a turn' });
  /** Rent has its own big effect. Every other payment of yours gets the notes in this panel. */
  const mine = $derived(event?.e === 'bank' ? event.who === you : event?.e === 'pay' && (event.from === you || event.to === you));
  const gain = $derived(event?.e === 'pay' ? event.to === you : (story.amount ?? 0) > 0);
</script>

{#snippet fan()}<span class={['fan', { gain, between: other }]}><NoteFan amount={story.amount ?? 0} max={5} /></span>{/snippet}

<section class={['now', { two: other || mine }, paper === 'free' ? 'good' : paper ? 'bad' : story.mood]} aria-live="polite">
  {#key event ?? story.text}
    <div class="scene">
      {#if card}
        <div class={['card', card.mood]}><b>{card.title}</b><span>{fairText(card.text, game.rules.startMoney)}</span></div>
      {:else}
        {#if who}<span class="who"><Rider player={who} size="var(--pic)" /><i class={['badge', { spin: story.art === 'committee' }]}><Art id={paper ?? story.art} /></i></span>
        {:else if event?.e === 'mehngai'}<i class="alone puffed"><Puff percent={event.percent} /></i>
        {:else}<i class={['alone', { spin: story.secret }]}><Art id={story.art} /></i>{/if}
        {#if other}{#if mine}{@render fan()}{:else}<i class="arrow"><Art id="trade" /></i>{/if}<Rider player={other} size="var(--pic)" />{/if}
        {#if event?.e === 'dice'}<span class="dice roll">{#each event.dice as _, i (i)}<i><Die n={5 - i * 2} {skin} /></i>{/each}</span>
        {:else if event?.e === 'move' && thrown && thrown.who === event.who}<span class="dice">{#each thrown.dice as n, i (i)}<i><Die {n} skin={thrown.skin} flat /></i>{/each}</span>{/if}
        {#if mine && !other}{@render fan()}{/if}
      {/if}
    </div>
    <div class="words">
      {#if card && who}<Rider player={who} size="3.6em" name you={who.id === you} />{:else if who}<small class={{ pair: other }}>{who.id === you ? 'You' : who.name}{#if other}{' › '}{other.id === you ? 'You' : other.name}{/if}</small>{/if}
      {#if !card}<b>{paper ? PAPER[paper] : story.text}</b>{/if}
      {#if story.amount}<strong>{mine ? (gain ? '+' : '−') : ''}{rupees(story.amount)}</strong>{:else if story.place && (event?.e === 'noRent' || event?.e === 'qabza' || event?.e === 'qabzaEnd')}<strong class="place">{placeById(story.place).name}</strong>{/if}
    </div>
  {/key}
</section>

<style>
  .now { --pic: 5.4em; --bg: var(--cobalt); position: relative; flex: none; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 1em; min-height: 8.4em; padding: 0.7em 1em; border-radius: 1.5em; background: var(--bg); box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; overflow: hidden; transition: background 0.2s; }
  .now::before { content: ''; position: absolute; inset: 0.42em; border-radius: 1.1em; background: repeating-conic-gradient(from 6deg at 28% 55%, #ffffff17 0 12deg, transparent 0 24deg); }
  .two { --pic: 4.3em; }
  .good { --bg: #178a4c; } .bad { --bg: #c42f23; } .odd { --bg: #c42a73; }
  .scene, .words { position: relative; animation: in 0.25s cubic-bezier(0.3, 1.5, 0.6, 1); }
  .scene { display: flex; align-items: center; justify-content: center; gap: 0.5em; min-width: 0; }
  .who { position: relative; display: block; } .badge { position: absolute; right: -0.7em; bottom: -0.5em; width: calc(var(--pic) * 0.52); filter: drop-shadow(0 0.12em 0 #14110f); }
  .alone { width: var(--pic); } .arrow { width: calc(var(--pic) * 0.45); margin-left: 0.5em; }
  .spin { animation: spin 1.2s linear infinite; }
  .words { display: grid; min-width: 0; line-height: 1.1; }
  small { font-weight: 800; font-size: 1.05em; opacity: 0.95; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pair { display: none; } :global(.wide) .pair { display: block; }
  .words b { font: 400 1.45em/1.08 var(--display); text-wrap: balance; text-shadow: 0 0.09em 0 #14110f; }
  strong { justify-self: start; margin-top: 0.2em; padding: 0.12em 0.5em; border-radius: 0.45em; background: #14110f; color: var(--marigold); font: 400 1.3em/1.2 var(--display); white-space: nowrap; }
  .place { font-size: 1em; white-space: normal; }
  .dice { display: flex; gap: 0.35em; margin-left: 0.6em; } .dice i { width: calc(var(--pic) * 0.55); }
  .roll i { animation: tumble 0.4s linear infinite; } .roll i + i { animation-direction: reverse; animation-duration: 0.5s; }
  .fan { flex: none; width: 6.6em; margin-left: 0.3em; animation: gone 1s ease-in 0.25s both; } .fan.between { width: 5em; margin: 0 0 0 0.5em; } .fan.gain { animation: come 0.55s cubic-bezier(0.3, 1.4, 0.5, 1) both; }
  .card { display: grid; gap: 0.25em; width: 13em; padding: 0.8em 0.8em 0.7em; border-radius: 0.8em; background: var(--cream); color: #14110f; box-shadow: 0 0 0 0.2em #14110f, inset 0 0.55em 0 var(--marigold); text-align: center; rotate: -3deg; }
  .card.good { box-shadow: 0 0 0 0.2em #14110f, inset 0 0.55em 0 var(--parrot); } .card.bad { box-shadow: 0 0 0 0.2em #14110f, inset 0 0.55em 0 var(--vermilion); }
  .card b { margin-top: 0.3em; font: 400 1.25em/1.05 var(--display); } .card span { font-weight: 800; font-size: 1.1em; line-height: 1.15; }

  :global(.wide) .now { --pic: min(8em, 17cqw, 30cqh); flex: 1; min-height: 0; flex-direction: column; }
  :global(.wide) .two { --pic: min(6em, 13cqw, 24cqh); }
  :global(.wide) .words { justify-items: center; text-align: center; } :global(.wide) strong { justify-self: center; }
  :global(.wide) .words b { font-size: 1.7em; }
  @keyframes in { from { scale: 0.8; opacity: 0; } }
  @keyframes spin { to { rotate: 360deg; } }
  @keyframes tumble { to { rotate: 360deg; } }
  @keyframes gone { to { translate: 60% -90%; rotate: 24deg; opacity: 0; } }
  @keyframes come { from { translate: 50% -130%; rotate: -30deg; opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .fan { animation: none; } }
</style>
