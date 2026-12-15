import { supabase } from '@/lib/customSupabaseClient';

// Article date updates
const ARTICLE_DATE_UPDATES = [
  {
    title: "Digital Transformation in Banking Sector",
    newDate: "2026-04-05T10:00:00Z"
  },
  {
    title: "Legacy Banking Systems Modernization Strategy",
    newDate: "2026-04-10T10:00:00Z"
  },
  {
    title: "Banking Changes - Curriculum Innovation in Tech Organizations",
    newDate: "2026-04-15T10:00:00Z"
  },
  {
    title: "Cloud-Native Banking Solutions",
    newDate: "2026-04-20T10:00:00Z"
  }
];

// Forum thread date updates
const THREAD_DATE_UPDATES = [
  {
    title: "Best practices for banking system migration",
    newDate: "2026-04-03T10:00:00Z"
  },
  {
    title: "Challenges in modernizing legacy banking infrastructure",
    newDate: "2026-04-08T10:00:00Z"
  },
  {
    title: "Role of AI in banking modernization",
    newDate: "2026-04-12T10:00:00Z"
  },
  {
    title: "Security considerations during banking digital transformation",
    newDate: "2026-04-17T10:00:00Z"
  },
  {
    title: "Customer experience improvements through banking modernization",
    newDate: "2026-04-22T10:00:00Z"
  },
  {
    title: "Regulatory compliance in modern banking systems",
    newDate: "2026-04-25T10:00:00Z"
  }
];

export async function updateArticleDates() {
  const results = {
    total: ARTICLE_DATE_UPDATES.length,
    updated: 0,
    errors: 0,
    details: []
  };

  for (const article of ARTICLE_DATE_UPDATES) {
    try {
      const { data, error } = await supabase
        .from('articles')
        .update({ 
          created_at: article.newDate,
          updated_at: article.newDate
        })
        .eq('title', article.title)
        .select();

      if (error) {
        throw new Error(`Update failed: ${error.message}`);
      }

      if (data && data.length > 0) {
        results.updated++;
        results.details.push({
          title: article.title,
          status: 'updated',
          newDate: article.newDate,
          reason: 'Successfully updated'
        });
        console.log(`✅ Updated article: ${article.title} → ${article.newDate}`);
      } else {
        results.details.push({
          title: article.title,
          status: 'not_found',
          newDate: article.newDate,
          reason: 'Article not found in database'
        });
        console.log(`⚠️  Article not found: ${article.title}`);
      }

    } catch (error) {
      results.errors++;
      results.details.push({
        title: article.title,
        status: 'error',
        newDate: article.newDate,
        reason: error.message
      });
      console.error(`❌ Error updating ${article.title}:`, error.message);
    }
  }

  return results;
}

export async function updateThreadDates() {
  const results = {
    total: THREAD_DATE_UPDATES.length,
    updated: 0,
    errors: 0,
    details: []
  };

  for (const thread of THREAD_DATE_UPDATES) {
    try {
      const { data, error } = await supabase
        .from('forum_threads')
        .update({ 
          created_at: thread.newDate,
          updated_at: thread.newDate
        })
        .eq('title', thread.title)
        .select();

      if (error) {
        throw new Error(`Update failed: ${error.message}`);
      }

      if (data && data.length > 0) {
        results.updated++;
        results.details.push({
          title: thread.title,
          status: 'updated',
          newDate: thread.newDate,
          reason: 'Successfully updated'
        });
        console.log(`✅ Updated thread: ${thread.title} → ${thread.newDate}`);
      } else {
        results.details.push({
          title: thread.title,
          status: 'not_found',
          newDate: thread.newDate,
          reason: 'Thread not found in database'
        });
        console.log(`⚠️  Thread not found: ${thread.title}`);
      }

    } catch (error) {
      results.errors++;
      results.details.push({
        title: thread.title,
        status: 'error',
        newDate: thread.newDate,
        reason: error.message
      });
      console.error(`❌ Error updating ${thread.title}:`, error.message);
    }
  }

  return results;
}

export async function updateNeerajAggarwalRoles() {
  const results = {
    editorUpdates: { count: 0, details: [] },
    chiefEditorUpdates: { count: 0, details: [] },
    errors: 0
  };

  try {
    // Update February 2026 articles (Editor role)
    const februaryStart = '2026-02-01T00:00:00Z';
    const februaryEnd = '2026-02-28T23:59:59Z';

    const { data: februaryData, error: februaryError } = await supabase
      .from('articles')
      .update({ author_role: 'Editor' })
      .eq('author_name', 'Neeraj Aggarwal')
      .gte('created_at', februaryStart)
      .lte('created_at', februaryEnd)
      .select();

    if (februaryError) {
      throw new Error(`February update failed: ${februaryError.message}`);
    }

    if (februaryData) {
      results.editorUpdates.count = februaryData.length;
      results.editorUpdates.details = februaryData.map(article => ({
        title: article.title,
        created_at: article.created_at,
        role: 'Editor'
      }));
      console.log(`✅ Updated ${februaryData.length} February articles to Editor role`);
    }

    // Update May 2026 onwards articles (Chief Editor role)
    const mayStart = '2026-05-01T00:00:00Z';

    const { data: mayData, error: mayError } = await supabase
      .from('articles')
      .update({ author_role: 'Chief Editor' })
      .eq('author_name', 'Neeraj Aggarwal')
      .gte('created_at', mayStart)
      .select();

    if (mayError) {
      throw new Error(`May update failed: ${mayError.message}`);
    }

    if (mayData) {
      results.chiefEditorUpdates.count = mayData.length;
      results.chiefEditorUpdates.details = mayData.map(article => ({
        title: article.title,
        created_at: article.created_at,
        role: 'Chief Editor'
      }));
      console.log(`✅ Updated ${mayData.length} May+ articles to Chief Editor role`);
    }

  } catch (error) {
    results.errors++;
    console.error('❌ Error updating Neeraj Aggarwal roles:', error.message);
  }

  return results;
}

export async function runAllAprilMigrations() {
  console.log('🚀 Starting April dates migration...\n');

  console.log('📝 Task 1: Updating article dates...');
  const articleResults = await updateArticleDates();
  console.log(`✅ Articles: ${articleResults.updated} updated, ${articleResults.errors} errors\n`);

  console.log('💬 Task 2: Updating forum thread dates...');
  const threadResults = await updateThreadDates();
  console.log(`✅ Threads: ${threadResults.updated} updated, ${threadResults.errors} errors\n`);

  console.log('👤 Task 3: Updating Neeraj Aggarwal author roles...');
  const roleResults = await updateNeerajAggarwalRoles();
  console.log(`✅ Roles: ${roleResults.editorUpdates.count} Editor, ${roleResults.chiefEditorUpdates.count} Chief Editor\n`);

  return {
    articles: articleResults,
    threads: threadResults,
    roles: roleResults,
    summary: {
      totalArticlesUpdated: articleResults.updated,
      totalThreadsUpdated: threadResults.updated,
      totalEditorRoles: roleResults.editorUpdates.count,
      totalChiefEditorRoles: roleResults.chiefEditorUpdates.count,
      totalErrors: articleResults.errors + threadResults.errors + roleResults.errors,
      success: (articleResults.errors + threadResults.errors + roleResults.errors) === 0
    }
  };
}

export function getAprilMigrationSummary(results) {
  return {
    success: results.summary.success,
    message: `Migration completed: ${results.summary.totalArticlesUpdated} articles updated, ${results.summary.totalThreadsUpdated} threads updated, ${results.summary.totalEditorRoles + results.summary.totalChiefEditorRoles} role assignments`,
    ...results
  };
}