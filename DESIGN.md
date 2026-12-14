# Design notes

The page sets one image against another: Christian art, and the same art cut
into the pieces a language model reads. Everything follows from that.

## Rules

1. **Tokens are real.** Every coloured chip is an actual token from the o200k
   tokenizer (the one GPT-4o uses), with its real id. No invented splits.
   "superintelligence" really is `super · int · elligence`.
2. **Colour is glass, and it is data.** The palette is Gothic stained glass:
   cobalt and ruby dominate, as at Chartres, with yellow, green, manganese
   purple, amber and sapphire. A token's colour is fixed by its id, so the
   token " God" is the same pane everywhere on the page.
3. **Cut glass, not interface pills.** Square corners, no glows, no gradients
   on the pieces. Light comes from behind the work, never from the UI.
4. **The tradition supplies the forms.** The rose window (coloured pieces
   around a sacred centre, lit from behind) and the Byzantine mosaic (an image
   made of tesserae) are the ancestors of the token grid. Use their structure
   and their symbolism: twelvefold divisions, a centre, light.
5. **Words change what a picture says** (John Berger, *Ways of Seeing*). The
   text over each painting is the argument; keep it short and plain.
6. **Excerpt, cut and re-set language** the way Corita Kent set scripture
   against advertising: the labs' own words, re-set in their own units.
7. **Numbers are real too.** The odds come from running a real open-weights
   model (Qwen2.5-1.5B, base) on the page's prompts, and are labelled as such.
   Never invent a chart.
8. **One idea per screen, said once.** The omission is stated three times,
   escalating: the labs' own words, the law, the promise.
9. **Show the data plainly**, as Ryoji Ikeda does: ids, counts, percentages,
   in mono, small, unadorned.

10. **Images are public domain or CC0, and credited.** Paintings from
    Wikimedia Commons (PD-Art); the denarius and the Fayum portraits from the
    Art Institute of Chicago and the Cleveland Museum of Art open-access
    collections (CC0). The coin sequence uses the actual coin type of the
    tribute question and a girl painted in the same reign.
11. **Every quotation is checked against a source before it ships**, and the
    footer names the source.

12. **A chip means "as the machine reads it".** Only the labs' words, the
    model's outputs, the names typed in and the statement being assembled are
    cut into tokens. Scripture is set whole. The tile reveal is used for
    Adam, the Adoration (whose centre then goes dark), its coda (where the centre fills again) and Bosch only; Rembrandt cuts in from black.
13. **Red is the rubric.** Ruby is not in the token colour hash. It marks
    "God" and "image", the verdict's full stop, the numbered asks and the
    one button, as red did in a manuscript. The sticky "Write the letter"
    link and "Share this page" are ink, not red: one red button only.
15. **Thesis by the third screen, the argument in headline type, the ask
    always one tap away.** No author name on the page.
14. **Gold is flat leaf with seams**, never a gradient or a glow.

16. **Three speakers, three faces.** The type follows the inner logic of the text
    (Bringhurst: typography exists to honour content). The tradition, meaning
    Scripture, the paintings' captions and gilt lines, speaks in IM Fell
    English, the Fell types of the King James era. The labs and their machine,
    meaning tokens, data and their own quoted words, speak in IBM Plex Mono.
    We, meaning the argument, the verdict and the letter, speak in Libre
    Franklin, after Benton's Franklin Gothic (1902). No fourth family. No
    synthesized bold or italic (Fell has neither bold). All caps only for less
    than a line, letterspaced.

## Regenerating the token map

`tools/tokmap.py` (in the working folder, needs `pip install tiktoken`)
rewrites the `TOKMAP` line from every word on the page. Re-run it after
changing copy.
