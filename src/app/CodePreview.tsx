import styles from "./page.module.css";

export default function CodePreview() {
  return (
    <span className={styles.code}>
      <span><b>async function</b> <em>getFoodPhotos</em>() {"{"}</span>
      <span>  <b>const</b> {"{ data, error }"} = <b>await</b> supabase</span>
      <span>    .<em>from</em>(<i>&quot;photos&quot;</i>)</span>
      <span>    .<em>select</em>(<i>&quot;id, title, description, image_path, tags, category, created_at, image_timestamp, likes, views&quot;</i>)</span>
      <span>    .<em>eq</em>(<i>&quot;category&quot;</i>, <i>&quot;food&quot;</i>)</span>
    </span>
  );
}
