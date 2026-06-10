import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Activate Key Signing Key",
					"value": "Activate Key Signing Key",
					"action": "Activate Key Signing Key",
					"description": "Activates a key-signing key (KSK) so that it can be used for signing by DNSSEC. This operation changes the KSK status to <code>ACTIVE</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/keysigningkey/{{$parameter[\"HostedZoneId\"]}}/{{$parameter[\"Name\"]}}/activate"
						}
					}
				},
				{
					"name": "Associate VPC With Hosted Zone",
					"value": "Associate VPC With Hosted Zone",
					"action": "Associate VPC With Hosted Zone",
					"description": "<p>Associates an Amazon VPC with a private hosted zone. </p> <important> <p>To perform the association, the VPC and the private hosted zone must already exist. You can't convert a public hosted zone into a private hosted zone.</p> </important> <note> <p>If you want to associate a VPC that was created by using one Amazon Web Services account with a private hosted zone that was created by using a different account, the Amazon Web Services account that created the private hosted zone must first submit a <code>CreateVPCAssociationAuthorization</code> request. Then the account that created the VPC must submit an <code>AssociateVPCWithHostedZone</code> request.</p> </note> <note> <p>When granting access, the hosted zone and the Amazon VPC must belong to the same partition. A partition is a group of Amazon Web Services Regions. Each Amazon Web Services account is scoped to one partition.</p> <p>The following are the supported partitions:</p> <ul> <li> <p> <code>aws</code> - Amazon Web Services Regions</p> </li> <li> <p> <code>aws-cn</code> - China Regions</p> </li> <li> <p> <code>aws-us-gov</code> - Amazon Web Services GovCloud (US) Region</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Access Management</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/associatevpc"
						}
					}
				},
				{
					"name": "Change Cidr Collection",
					"value": "Change Cidr Collection",
					"action": "Change Cidr Collection",
					"description": "<p>Creates, changes, or deletes CIDR blocks within a collection. Contains authoritative IP information mapping blocks to one or multiple locations.</p> <p>A change request can update multiple locations in a collection at a time, which is helpful if you want to move one or more CIDR blocks from one location to another in one transaction, without downtime. </p> <p> <b>Limits</b> </p> <p>The max number of CIDR blocks included in the request is 1000. As a result, big updates require multiple API calls.</p> <p> <b> PUT and DELETE_IF_EXISTS</b> </p> <p>Use <code>ChangeCidrCollection</code> to perform the following actions:</p> <ul> <li> <p> <code>PUT</code>: Create a CIDR block within the specified collection.</p> </li> <li> <p> <code> DELETE_IF_EXISTS</code>: Delete an existing CIDR block from the collection.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/cidrcollection/{{$parameter[\"CidrCollectionId\"]}}"
						}
					}
				},
				{
					"name": "Delete Cidr Collection",
					"value": "Delete Cidr Collection",
					"action": "Delete Cidr Collection",
					"description": "Deletes a CIDR collection in the current Amazon Web Services account. The collection must be empty before it can be deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/cidrcollection/{{$parameter[\"CidrCollectionId\"]}}"
						}
					}
				},
				{
					"name": "List Cidr Locations",
					"value": "List Cidr Locations",
					"action": "List Cidr Locations",
					"description": "Returns a paginated list of CIDR locations for the given collection (metadata only, does not include CIDR blocks).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/cidrcollection/{{$parameter[\"CidrCollectionId\"]}}"
						}
					}
				},
				{
					"name": "Change Resource Record Sets",
					"value": "Change Resource Record Sets",
					"action": "Change Resource Record Sets",
					"description": "<p>Creates, changes, or deletes a resource record set, which contains authoritative DNS information for a specified domain name or subdomain name. For example, you can use <code>ChangeResourceRecordSets</code> to create a resource record set that routes traffic for test.example.com to a web server that has an IP address of 192.0.2.44.</p> <p> <b>Deleting Resource Record Sets</b> </p> <p>To delete a resource record set, you must specify all the same values that you specified when you created it.</p> <p> <b>Change Batches and Transactional Changes</b> </p> <p>The request body must include a document with a <code>ChangeResourceRecordSetsRequest</code> element. The request body contains a list of change items, known as a change batch. Change batches are considered transactional changes. Route 53 validates the changes in the request and then either makes all or none of the changes in the change batch request. This ensures that DNS routing isn't adversely affected by partial changes to the resource record sets in a hosted zone. </p> <p>For example, suppose a change batch request contains two changes: it deletes the <code>CNAME</code> resource record set for www.example.com and creates an alias resource record set for www.example.com. If validation for both records succeeds, Route 53 deletes the first resource record set and creates the second resource record set in a single operation. If validation for either the <code>DELETE</code> or the <code>CREATE</code> action fails, then the request is canceled, and the original <code>CNAME</code> record continues to exist.</p> <note> <p>If you try to delete the same resource record set more than once in a single change batch, Route 53 returns an <code>InvalidChangeBatch</code> error.</p> </note> <p> <b>Traffic Flow</b> </p> <p>To create resource record sets for complex routing configurations, use either the traffic flow visual editor in the Route 53 console or the API actions for traffic policies and traffic policy instances. Save the configuration as a traffic policy, then associate the traffic policy with one or more domain names (such as example.com) or subdomain names (such as www.example.com), in the same hosted zone or in multiple hosted zones. You can roll back the updates if the new configuration isn't performing as expected. For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/traffic-flow.html\">Using Traffic Flow to Route DNS Traffic</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p> <b>Create, Delete, and Upsert</b> </p> <p>Use <code>ChangeResourceRecordsSetsRequest</code> to perform the following actions:</p> <ul> <li> <p> <code>CREATE</code>: Creates a resource record set that has the specified values.</p> </li> <li> <p> <code>DELETE</code>: Deletes an existing resource record set that has the specified values.</p> </li> <li> <p> <code>UPSERT</code>: If a resource set exists Route 53 updates it with the values in the request. </p> </li> </ul> <p> <b>Syntaxes for Creating, Updating, and Deleting Resource Record Sets</b> </p> <p>The syntax for a request depends on the type of resource record set that you want to create, delete, or update, such as weighted, alias, or failover. The XML elements in your request must appear in the order listed in the syntax. </p> <p>For an example for each type of resource record set, see \"Examples.\"</p> <p>Don't refer to the syntax in the \"Parameter Syntax\" section, which includes all of the elements for every kind of resource record set that you can create, delete, or update by using <code>ChangeResourceRecordSets</code>. </p> <p> <b>Change Propagation to Route 53 DNS Servers</b> </p> <p>When you submit a <code>ChangeResourceRecordSets</code> request, Route 53 propagates your changes to all of the Route 53 authoritative DNS servers. While your changes are propagating, <code>GetChange</code> returns a status of <code>PENDING</code>. When propagation is complete, <code>GetChange</code> returns a status of <code>INSYNC</code>. Changes generally propagate to all Route 53 name servers within 60 seconds. For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html\">GetChange</a>.</p> <p> <b>Limits on ChangeResourceRecordSets Requests</b> </p> <p>For information about the limits on a <code>ChangeResourceRecordSets</code> request, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html\">Limits</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/rrset/"
						}
					}
				},
				{
					"name": "Change Tags For Resource",
					"value": "Change Tags For Resource",
					"action": "Change Tags For Resource",
					"description": "<p>Adds, edits, or deletes tags for a health check or a hosted zone.</p> <p>For information about using tags for cost allocation, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html\">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/tags/{{$parameter[\"ResourceType\"]}}/{{$parameter[\"ResourceId\"]}}"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Lists tags for one health check or hosted zone. </p> <p>For information about using tags for cost allocation, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html\">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/tags/{{$parameter[\"ResourceType\"]}}/{{$parameter[\"ResourceId\"]}}"
						}
					}
				},
				{
					"name": "Create Cidr Collection",
					"value": "Create Cidr Collection",
					"action": "Create Cidr Collection",
					"description": "Creates a CIDR collection in the current Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/cidrcollection"
						}
					}
				},
				{
					"name": "List Cidr Collections",
					"value": "List Cidr Collections",
					"action": "List Cidr Collections",
					"description": "Returns a paginated list of CIDR collections in the Amazon Web Services account (metadata only).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/cidrcollection"
						}
					}
				},
				{
					"name": "Create Health Check",
					"value": "Create Health Check",
					"action": "Create Health Check",
					"description": "<p>Creates a new health check.</p> <p>For information about adding health checks to resource record sets, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ResourceRecordSet.html#Route53-Type-ResourceRecordSet-HealthCheckId\">HealthCheckId</a> in <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ChangeResourceRecordSets.html\">ChangeResourceRecordSets</a>. </p> <p> <b>ELB Load Balancers</b> </p> <p>If you're registering EC2 instances with an Elastic Load Balancing (ELB) load balancer, do not create Amazon Route 53 health checks for the EC2 instances. When you register an EC2 instance with a load balancer, you configure settings for an ELB health check, which performs a similar function to a Route 53 health check.</p> <p> <b>Private Hosted Zones</b> </p> <p>You can associate health checks with failover resource record sets in a private hosted zone. Note the following:</p> <ul> <li> <p>Route 53 health checkers are outside the VPC. To check the health of an endpoint within a VPC by IP address, you must assign a public IP address to the instance in the VPC.</p> </li> <li> <p>You can configure a health checker to check the health of an external resource that the instance relies on, such as a database server.</p> </li> <li> <p>You can create a CloudWatch metric, associate an alarm with the metric, and then create a health check that is based on the state of the alarm. For example, you might create a CloudWatch metric that checks the status of the Amazon EC2 <code>StatusCheckFailed</code> metric, add an alarm to the metric, and then create a health check that is based on the state of the alarm. For information about creating CloudWatch metrics and alarms by using the CloudWatch console, see the <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/WhatIsCloudWatch.html\">Amazon CloudWatch User Guide</a>.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/healthcheck"
						}
					}
				},
				{
					"name": "List Health Checks",
					"value": "List Health Checks",
					"action": "List Health Checks",
					"description": "Retrieve a list of the health checks that are associated with the current Amazon Web Services account. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/healthcheck"
						}
					}
				},
				{
					"name": "Create Hosted Zone",
					"value": "Create Hosted Zone",
					"action": "Create Hosted Zone",
					"description": "<p>Creates a new public or private hosted zone. You create records in a public hosted zone to define how you want to route traffic on the internet for a domain, such as example.com, and its subdomains (apex.example.com, acme.example.com). You create records in a private hosted zone to define how you want to route traffic for a domain and its subdomains within one or more Amazon Virtual Private Clouds (Amazon VPCs). </p> <important> <p>You can't convert a public hosted zone to a private hosted zone or vice versa. Instead, you must create a new hosted zone with the same name and create new resource record sets.</p> </important> <p>For more information about charges for hosted zones, see <a href=\"http://aws.amazon.com/route53/pricing/\">Amazon Route 53 Pricing</a>.</p> <p>Note the following:</p> <ul> <li> <p>You can't create a hosted zone for a top-level domain (TLD) such as .com.</p> </li> <li> <p>For public hosted zones, Route 53 automatically creates a default SOA record and four NS records for the zone. For more information about SOA and NS records, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/SOA-NSrecords.html\">NS and SOA Records that Route 53 Creates for a Hosted Zone</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you want to use the same name servers for multiple public hosted zones, you can optionally associate a reusable delegation set with the hosted zone. See the <code>DelegationSetId</code> element.</p> </li> <li> <p>If your domain is registered with a registrar other than Route 53, you must update the name servers with your registrar to make Route 53 the DNS service for the domain. For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/MigratingDNS.html\">Migrating DNS Service for an Existing Domain to Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>. </p> </li> </ul> <p>When you submit a <code>CreateHostedZone</code> request, the initial status of the hosted zone is <code>PENDING</code>. For public hosted zones, this means that the NS and SOA records are not yet available on all Route 53 DNS servers. When the NS and SOA records are available, the status of the zone changes to <code>INSYNC</code>.</p> <p>The <code>CreateHostedZone</code> request requires the caller to have an <code>ec2:DescribeVpcs</code> permission.</p> <note> <p>When creating private hosted zones, the Amazon VPC must belong to the same partition where the hosted zone is created. A partition is a group of Amazon Web Services Regions. Each Amazon Web Services account is scoped to one partition.</p> <p>The following are the supported partitions:</p> <ul> <li> <p> <code>aws</code> - Amazon Web Services Regions</p> </li> <li> <p> <code>aws-cn</code> - China Regions</p> </li> <li> <p> <code>aws-us-gov</code> - Amazon Web Services GovCloud (US) Region</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Access Management</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone"
						}
					}
				},
				{
					"name": "List Hosted Zones",
					"value": "List Hosted Zones",
					"action": "List Hosted Zones",
					"description": "<p>Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account. The response includes a <code>HostedZones</code> child element for each hosted zone.</p> <p>Amazon Route 53 returns a maximum of 100 items in each response. If you have a lot of hosted zones, you can use the <code>maxitems</code> parameter to list them in groups of up to 100.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzone"
						}
					}
				},
				{
					"name": "Create Key Signing Key",
					"value": "Create Key Signing Key",
					"action": "Create Key Signing Key",
					"description": "Creates a new key-signing key (KSK) associated with a hosted zone. You can only have two KSKs per hosted zone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/keysigningkey"
						}
					}
				},
				{
					"name": "Create Query Logging Config",
					"value": "Create Query Logging Config",
					"action": "Create Query Logging Config",
					"description": "<p>Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group.</p> <p>DNS query logs contain information about the queries that Route 53 receives for a specified public hosted zone, such as the following:</p> <ul> <li> <p>Route 53 edge location that responded to the DNS query</p> </li> <li> <p>Domain or subdomain that was requested</p> </li> <li> <p>DNS record type, such as A or AAAA</p> </li> <li> <p>DNS response code, such as <code>NoError</code> or <code>ServFail</code> </p> </li> </ul> <dl> <dt>Log Group and Resource Policy</dt> <dd> <p>Before you create a query logging configuration, perform the following operations.</p> <note> <p>If you create a query logging configuration using the Route 53 console, Route 53 performs these operations automatically.</p> </note> <ol> <li> <p>Create a CloudWatch Logs log group, and make note of the ARN, which you specify when you create a query logging configuration. Note the following:</p> <ul> <li> <p>You must create the log group in the us-east-1 region.</p> </li> <li> <p>You must use the same Amazon Web Services account to create the log group and the hosted zone that you want to configure query logging for.</p> </li> <li> <p>When you create log groups for query logging, we recommend that you use a consistent prefix, for example:</p> <p> <code>/aws/route53/<i>hosted zone name</i> </code> </p> <p>In the next step, you'll create a resource policy, which controls access to one or more log groups and the associated Amazon Web Services resources, such as Route 53 hosted zones. There's a limit on the number of resource policies that you can create, so we recommend that you use a consistent prefix so you can use the same resource policy for all the log groups that you create for query logging.</p> </li> </ul> </li> <li> <p>Create a CloudWatch Logs resource policy, and give it the permissions that Route 53 needs to create log streams and to send query logs to log streams. For the value of <code>Resource</code>, specify the ARN for the log group that you created in the previous step. To use the same resource policy for all the CloudWatch Logs log groups that you created for query logging configurations, replace the hosted zone name with <code>*</code>, for example:</p> <p> <code>arn:aws:logs:us-east-1:123412341234:log-group:/aws/route53/*</code> </p> <p>To avoid the confused deputy problem, a security issue where an entity without a permission for an action can coerce a more-privileged entity to perform it, you can optionally limit the permissions that a service has to a resource in a resource-based policy by supplying the following values:</p> <ul> <li> <p>For <code>aws:SourceArn</code>, supply the hosted zone ARN used in creating the query logging configuration. For example, <code>aws:SourceArn: arn:aws:route53:::hostedzone/hosted zone ID</code>.</p> </li> <li> <p>For <code>aws:SourceAccount</code>, supply the account ID for the account that creates the query logging configuration. For example, <code>aws:SourceAccount:111111111111</code>.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html\">The confused deputy problem</a> in the <i>Amazon Web Services IAM User Guide</i>.</p> <note> <p>You can't use the CloudWatch console to create or edit a resource policy. You must use the CloudWatch API, one of the Amazon Web Services SDKs, or the CLI.</p> </note> </li> </ol> </dd> <dt>Log Streams and Edge Locations</dt> <dd> <p>When Route 53 finishes creating the configuration for DNS query logging, it does the following:</p> <ul> <li> <p>Creates a log stream for an edge location the first time that the edge location responds to DNS queries for the specified hosted zone. That log stream is used to log all queries that Route 53 responds to for that edge location.</p> </li> <li> <p>Begins to send query logs to the applicable log stream.</p> </li> </ul> <p>The name of each log stream is in the following format:</p> <p> <code> <i>hosted zone ID</i>/<i>edge location code</i> </code> </p> <p>The edge location code is a three-letter code and an arbitrarily assigned number, for example, DFW3. The three-letter code typically corresponds with the International Air Transport Association airport code for an airport near the edge location. (These abbreviations might change in the future.) For a list of edge locations, see \"The Route 53 Global Network\" on the <a href=\"http://aws.amazon.com/route53/details/\">Route 53 Product Details</a> page.</p> </dd> <dt>Queries That Are Logged</dt> <dd> <p>Query logs contain only the queries that DNS resolvers forward to Route 53. If a DNS resolver has already cached the response to a query (such as the IP address for a load balancer for example.com), the resolver will continue to return the cached response. It doesn't forward another query to Route 53 until the TTL for the corresponding resource record set expires. Depending on how many DNS queries are submitted for a resource record set, and depending on the TTL for that resource record set, query logs might contain information about only one query out of every several thousand queries that are submitted to DNS. For more information about how DNS works, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html\">Routing Internet Traffic to Your Website or Web Application</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </dd> <dt>Log File Format</dt> <dd> <p>For a list of the values in each query log and the format of each value, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/query-logs.html\">Logging DNS Queries</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </dd> <dt>Pricing</dt> <dd> <p>For information about charges for query logs, see <a href=\"http://aws.amazon.com/cloudwatch/pricing/\">Amazon CloudWatch Pricing</a>.</p> </dd> <dt>How to Stop Logging</dt> <dd> <p>If you want Route 53 to stop sending query logs to CloudWatch Logs, delete the query logging configuration. For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteQueryLoggingConfig.html\">DeleteQueryLoggingConfig</a>.</p> </dd> </dl>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/queryloggingconfig"
						}
					}
				},
				{
					"name": "List Query Logging Configs",
					"value": "List Query Logging Configs",
					"action": "List Query Logging Configs",
					"description": "<p>Lists the configurations for DNS query logging that are associated with the current Amazon Web Services account or the configuration that is associated with a specified hosted zone.</p> <p>For more information about DNS query logs, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateQueryLoggingConfig.html\">CreateQueryLoggingConfig</a>. Additional information, including the format of DNS query logs, appears in <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/query-logs.html\">Logging DNS Queries</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/queryloggingconfig"
						}
					}
				},
				{
					"name": "Create Reusable Delegation Set",
					"value": "Create Reusable Delegation Set",
					"action": "Create Reusable Delegation Set",
					"description": "<p>Creates a delegation set (a group of four name servers) that can be reused by multiple hosted zones that were created by the same Amazon Web Services account. </p> <p>You can also create a reusable delegation set that uses the four name servers that are associated with an existing hosted zone. Specify the hosted zone ID in the <code>CreateReusableDelegationSet</code> request.</p> <note> <p>You can't associate a reusable delegation set with a private hosted zone.</p> </note> <p>For information about using a reusable delegation set to configure white label name servers, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/white-label-name-servers.html\">Configuring White Label Name Servers</a>.</p> <p>The process for migrating existing hosted zones to use a reusable delegation set is comparable to the process for configuring white label name servers. You need to perform the following steps:</p> <ol> <li> <p>Create a reusable delegation set.</p> </li> <li> <p>Recreate hosted zones, and reduce the TTL to 60 seconds or less.</p> </li> <li> <p>Recreate resource record sets in the new hosted zones.</p> </li> <li> <p>Change the registrar's name servers to use the name servers for the new hosted zones.</p> </li> <li> <p>Monitor traffic for the website or application.</p> </li> <li> <p>Change TTLs back to their original values.</p> </li> </ol> <p>If you want to migrate existing hosted zones to use a reusable delegation set, the existing hosted zones can't use any of the name servers that are assigned to the reusable delegation set. If one or more hosted zones do use one or more name servers that are assigned to the reusable delegation set, you can do one of the following:</p> <ul> <li> <p>For small numbers of hosted zones—up to a few hundred—it's relatively easy to create reusable delegation sets until you get one that has four name servers that don't overlap with any of the name servers in your hosted zones.</p> </li> <li> <p>For larger numbers of hosted zones, the easiest solution is to use more than one reusable delegation set.</p> </li> <li> <p>For larger numbers of hosted zones, you can also migrate hosted zones that have overlapping name servers to hosted zones that don't have overlapping name servers, then migrate the hosted zones again to use the reusable delegation set.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/delegationset"
						}
					}
				},
				{
					"name": "List Reusable Delegation Sets",
					"value": "List Reusable Delegation Sets",
					"action": "List Reusable Delegation Sets",
					"description": "Retrieves a list of the reusable delegation sets that are associated with the current Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/delegationset"
						}
					}
				},
				{
					"name": "Create Traffic Policy",
					"value": "Create Traffic Policy",
					"action": "Create Traffic Policy",
					"description": "Creates a traffic policy, which you use to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/trafficpolicy"
						}
					}
				},
				{
					"name": "Create Traffic Policy Instance",
					"value": "Create Traffic Policy Instance",
					"action": "Create Traffic Policy Instance",
					"description": "Creates resource record sets in a specified hosted zone based on the settings in a specified traffic policy version. In addition, <code>CreateTrafficPolicyInstance</code> associates the resource record sets with a specified domain name (such as example.com) or subdomain name (such as www.example.com). Amazon Route 53 responds to DNS queries for the domain or subdomain name by using the resource record sets that <code>CreateTrafficPolicyInstance</code> created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/trafficpolicyinstance"
						}
					}
				},
				{
					"name": "Create Traffic Policy Version",
					"value": "Create Traffic Policy Version",
					"action": "Create Traffic Policy Version",
					"description": "Creates a new version of an existing traffic policy. When you create a new version of a traffic policy, you specify the ID of the traffic policy that you want to update and a JSON-formatted document that describes the new version. You use traffic policies to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). You can create a maximum of 1000 versions of a traffic policy. If you reach the limit and need to create another version, you'll need to start a new traffic policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/trafficpolicy/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Create VPC Association Authorization",
					"value": "Create VPC Association Authorization",
					"action": "Create VPC Association Authorization",
					"description": "<p>Authorizes the Amazon Web Services account that created a specified VPC to submit an <code>AssociateVPCWithHostedZone</code> request to associate the VPC with a specified hosted zone that was created by a different account. To submit a <code>CreateVPCAssociationAuthorization</code> request, you must use the account that created the hosted zone. After you authorize the association, use the account that created the VPC to submit an <code>AssociateVPCWithHostedZone</code> request.</p> <note> <p>If you want to associate multiple VPCs that you created by using one account with a hosted zone that you created by using a different account, you must submit one authorization request for each VPC.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/authorizevpcassociation"
						}
					}
				},
				{
					"name": "List VPC Association Authorizations",
					"value": "List VPC Association Authorizations",
					"action": "List VPC Association Authorizations",
					"description": "<p>Gets a list of the VPCs that were created by other accounts and that can be associated with a specified hosted zone because you've submitted one or more <code>CreateVPCAssociationAuthorization</code> requests. </p> <p>The response includes a <code>VPCs</code> element with a <code>VPC</code> child element for each VPC that can be associated with the hosted zone.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/authorizevpcassociation"
						}
					}
				},
				{
					"name": "Deactivate Key Signing Key",
					"value": "Deactivate Key Signing Key",
					"action": "Deactivate Key Signing Key",
					"description": "Deactivates a key-signing key (KSK) so that it will not be used for signing by DNSSEC. This operation changes the KSK status to <code>INACTIVE</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/keysigningkey/{{$parameter[\"HostedZoneId\"]}}/{{$parameter[\"Name\"]}}/deactivate"
						}
					}
				},
				{
					"name": "Delete Health Check",
					"value": "Delete Health Check",
					"action": "Delete Health Check",
					"description": "<p>Deletes a health check.</p> <important> <p>Amazon Route 53 does not prevent you from deleting a health check even if the health check is associated with one or more resource record sets. If you delete a health check and you don't update the associated resource record sets, the future status of the health check can't be predicted and may change. This will affect the routing of DNS queries for your DNS failover configuration. For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-deleting.html#health-checks-deleting.html\">Replacing and Deleting Health Checks</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </important> <p>If you're using Cloud Map and you configured Cloud Map to create a Route 53 health check when you register an instance, you can't use the Route 53 <code>DeleteHealthCheck</code> command to delete the health check. The health check is deleted automatically when you deregister the instance; there can be a delay of several hours before the health check is deleted from Route 53. </p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/healthcheck/{{$parameter[\"HealthCheckId\"]}}"
						}
					}
				},
				{
					"name": "Get Health Check",
					"value": "Get Health Check",
					"action": "Get Health Check",
					"description": "Gets information about a specified health check.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/healthcheck/{{$parameter[\"HealthCheckId\"]}}"
						}
					}
				},
				{
					"name": "Update Health Check",
					"value": "Update Health Check",
					"action": "Update Health Check",
					"description": "<p>Updates an existing health check. Note that some values can't be updated. </p> <p>For more information about updating health checks, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-deleting.html\">Creating, Updating, and Deleting Health Checks</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/healthcheck/{{$parameter[\"HealthCheckId\"]}}"
						}
					}
				},
				{
					"name": "Delete Hosted Zone",
					"value": "Delete Hosted Zone",
					"action": "Delete Hosted Zone",
					"description": "<p>Deletes a hosted zone.</p> <p>If the hosted zone was created by another service, such as Cloud Map, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DeleteHostedZone.html#delete-public-hosted-zone-created-by-another-service\">Deleting Public Hosted Zones That Were Created by Another Service</a> in the <i>Amazon Route 53 Developer Guide</i> for information about how to delete it. (The process is the same for public and private hosted zones that were created by another service.)</p> <p>If you want to keep your domain registration but you want to stop routing internet traffic to your website or web application, we recommend that you delete resource record sets in the hosted zone instead of deleting the hosted zone.</p> <important> <p>If you delete a hosted zone, you can't undelete it. You must create a new hosted zone and update the name servers for your domain registration, which can require up to 48 hours to take effect. (If you delegated responsibility for a subdomain to a hosted zone and you delete the child hosted zone, you must update the name servers in the parent hosted zone.) In addition, if you delete a hosted zone, someone could hijack the domain and route traffic to their own resources using your domain name.</p> </important> <p>If you want to avoid the monthly charge for the hosted zone, you can transfer DNS service for the domain to a free DNS service. When you transfer DNS service, you have to update the name servers for the domain registration. If the domain is registered with Route 53, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_UpdateDomainNameservers.html\">UpdateDomainNameservers</a> for information about how to replace Route 53 name servers with name servers for the new DNS service. If the domain is registered with another registrar, use the method provided by the registrar to update name servers for the domain registration. For more information, perform an internet search on \"free DNS service.\"</p> <p>You can delete a hosted zone only if it contains only the default SOA record and NS resource record sets. If the hosted zone contains other resource record sets, you must delete them before you can delete the hosted zone. If you try to delete a hosted zone that contains other resource record sets, the request fails, and Route 53 returns a <code>HostedZoneNotEmpty</code> error. For information about deleting records from your hosted zone, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ChangeResourceRecordSets.html\">ChangeResourceRecordSets</a>.</p> <p>To verify that the hosted zone has been deleted, do one of the following:</p> <ul> <li> <p>Use the <code>GetHostedZone</code> action to request information about the hosted zone.</p> </li> <li> <p>Use the <code>ListHostedZones</code> action to get a list of the hosted zones associated with the current Amazon Web Services account.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Get Hosted Zone",
					"value": "Get Hosted Zone",
					"action": "Get Hosted Zone",
					"description": "Gets information about a specified hosted zone including the four name servers assigned to the hosted zone.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Update Hosted Zone Comment",
					"value": "Update Hosted Zone Comment",
					"action": "Update Hosted Zone Comment",
					"description": "Updates the comment for a specified hosted zone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Delete Key Signing Key",
					"value": "Delete Key Signing Key",
					"action": "Delete Key Signing Key",
					"description": "<p>Deletes a key-signing key (KSK). Before you can delete a KSK, you must deactivate it. The KSK must be deactivated before you can delete it regardless of whether the hosted zone is enabled for DNSSEC signing.</p> <p>You can use <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeactivateKeySigningKey.html\">DeactivateKeySigningKey</a> to deactivate the key before you delete it.</p> <p>Use <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetDNSSEC.html\">GetDNSSEC</a> to verify that the KSK is in an <code>INACTIVE</code> status.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/keysigningkey/{{$parameter[\"HostedZoneId\"]}}/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "Delete Query Logging Config",
					"value": "Delete Query Logging Config",
					"action": "Delete Query Logging Config",
					"description": "<p>Deletes a configuration for DNS query logging. If you delete a configuration, Amazon Route 53 stops sending query logs to CloudWatch Logs. Route 53 doesn't delete any logs that are already in CloudWatch Logs.</p> <p>For more information about DNS query logs, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateQueryLoggingConfig.html\">CreateQueryLoggingConfig</a>.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/queryloggingconfig/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Get Query Logging Config",
					"value": "Get Query Logging Config",
					"action": "Get Query Logging Config",
					"description": "<p>Gets information about a specified configuration for DNS query logging.</p> <p>For more information about DNS query logs, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateQueryLoggingConfig.html\">CreateQueryLoggingConfig</a> and <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/query-logs.html\">Logging DNS Queries</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/queryloggingconfig/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Delete Reusable Delegation Set",
					"value": "Delete Reusable Delegation Set",
					"action": "Delete Reusable Delegation Set",
					"description": "<p>Deletes a reusable delegation set.</p> <important> <p>You can delete a reusable delegation set only if it isn't associated with any hosted zones.</p> </important> <p>To verify that the reusable delegation set is not associated with any hosted zones, submit a <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetReusableDelegationSet.html\">GetReusableDelegationSet</a> request and specify the ID of the reusable delegation set that you want to delete.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/delegationset/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Get Reusable Delegation Set",
					"value": "Get Reusable Delegation Set",
					"action": "Get Reusable Delegation Set",
					"description": "Retrieves information about a specified reusable delegation set, including the four name servers that are assigned to the delegation set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/delegationset/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Delete Traffic Policy",
					"value": "Delete Traffic Policy",
					"action": "Delete Traffic Policy",
					"description": "<p>Deletes a traffic policy.</p> <p>When you delete a traffic policy, Route 53 sets a flag on the policy to indicate that it has been deleted. However, Route 53 never fully deletes the traffic policy. Note the following:</p> <ul> <li> <p>Deleted traffic policies aren't listed if you run <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListTrafficPolicies.html\">ListTrafficPolicies</a>.</p> </li> <li> <p> There's no way to get a list of deleted policies.</p> </li> <li> <p>If you retain the ID of the policy, you can get information about the policy, including the traffic policy document, by running <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetTrafficPolicy.html\">GetTrafficPolicy</a>.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/trafficpolicy/{{$parameter[\"Id\"]}}/{{$parameter[\"Version\"]}}"
						}
					}
				},
				{
					"name": "Get Traffic Policy",
					"value": "Get Traffic Policy",
					"action": "Get Traffic Policy",
					"description": "<p>Gets information about a specific traffic policy version.</p> <p>For information about how of deleting a traffic policy affects the response from <code>GetTrafficPolicy</code>, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteTrafficPolicy.html\">DeleteTrafficPolicy</a>. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicy/{{$parameter[\"Id\"]}}/{{$parameter[\"Version\"]}}"
						}
					}
				},
				{
					"name": "Update Traffic Policy Comment",
					"value": "Update Traffic Policy Comment",
					"action": "Update Traffic Policy Comment",
					"description": "Updates the comment for a specified traffic policy version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/trafficpolicy/{{$parameter[\"Id\"]}}/{{$parameter[\"Version\"]}}"
						}
					}
				},
				{
					"name": "Delete Traffic Policy Instance",
					"value": "Delete Traffic Policy Instance",
					"action": "Delete Traffic Policy Instance",
					"description": "<p>Deletes a traffic policy instance and all of the resource record sets that Amazon Route 53 created when you created the instance.</p> <note> <p>In the Route 53 console, traffic policy instances are known as policy records.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2013-04-01/trafficpolicyinstance/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Get Traffic Policy Instance",
					"value": "Get Traffic Policy Instance",
					"action": "Get Traffic Policy Instance",
					"description": "<p>Gets information about a specified traffic policy instance.</p> <note> <p>After you submit a <code>CreateTrafficPolicyInstance</code> or an <code>UpdateTrafficPolicyInstance</code> request, there's a brief delay while Amazon Route 53 creates the resource record sets that are specified in the traffic policy definition. For more information, see the <code>State</code> response element.</p> </note> <note> <p>In the Route 53 console, traffic policy instances are known as policy records.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicyinstance/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Update Traffic Policy Instance",
					"value": "Update Traffic Policy Instance",
					"action": "Update Traffic Policy Instance",
					"description": "<p>Updates the resource record sets in a specified hosted zone that were created based on the settings in a specified traffic policy version.</p> <p>When you update a traffic policy instance, Amazon Route 53 continues to respond to DNS queries for the root resource record set name (such as example.com) while it replaces one group of resource record sets with another. Route 53 performs the following operations:</p> <ol> <li> <p>Route 53 creates a new group of resource record sets based on the specified traffic policy. This is true regardless of how significant the differences are between the existing resource record sets and the new resource record sets. </p> </li> <li> <p>When all of the new resource record sets have been created, Route 53 starts to respond to DNS queries for the root resource record set name (such as example.com) by using the new resource record sets.</p> </li> <li> <p>Route 53 deletes the old group of resource record sets that are associated with the root resource record set name.</p> </li> </ol>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/trafficpolicyinstance/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Delete VPC Association Authorization",
					"value": "Delete VPC Association Authorization",
					"action": "Delete VPC Association Authorization",
					"description": "<p>Removes authorization to submit an <code>AssociateVPCWithHostedZone</code> request to associate a specified VPC with a hosted zone that was created by a different account. You must use the account that created the hosted zone to submit a <code>DeleteVPCAssociationAuthorization</code> request.</p> <important> <p>Sending this request only prevents the Amazon Web Services account that created the VPC from associating the VPC with the Amazon Route 53 hosted zone in the future. If the VPC is already associated with the hosted zone, <code>DeleteVPCAssociationAuthorization</code> won't disassociate the VPC from the hosted zone. If you want to delete an existing association, use <code>DisassociateVPCFromHostedZone</code>.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/deauthorizevpcassociation"
						}
					}
				},
				{
					"name": "Disable Hosted Zone DNSSEC",
					"value": "Disable Hosted Zone DNSSEC",
					"action": "Disable Hosted Zone DNSSEC",
					"description": "Disables DNSSEC signing in a specific hosted zone. This action does not deactivate any key-signing keys (KSKs) that are active in the hosted zone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/disable-dnssec"
						}
					}
				},
				{
					"name": "Disassociate VPC From Hosted Zone",
					"value": "Disassociate VPC From Hosted Zone",
					"action": "Disassociate VPC From Hosted Zone",
					"description": "<p>Disassociates an Amazon Virtual Private Cloud (Amazon VPC) from an Amazon Route 53 private hosted zone. Note the following:</p> <ul> <li> <p>You can't disassociate the last Amazon VPC from a private hosted zone.</p> </li> <li> <p>You can't convert a private hosted zone into a public hosted zone.</p> </li> <li> <p>You can submit a <code>DisassociateVPCFromHostedZone</code> request using either the account that created the hosted zone or the account that created the Amazon VPC.</p> </li> <li> <p>Some services, such as Cloud Map and Amazon Elastic File System (Amazon EFS) automatically create hosted zones and associate VPCs with the hosted zones. A service can create a hosted zone using your account or using its own account. You can disassociate a VPC from a hosted zone only if the service created the hosted zone using your account.</p> <p>When you run <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListHostedZonesByVPC.html\">DisassociateVPCFromHostedZone</a>, if the hosted zone has a value for <code>OwningAccount</code>, you can use <code>DisassociateVPCFromHostedZone</code>. If the hosted zone has a value for <code>OwningService</code>, you can't use <code>DisassociateVPCFromHostedZone</code>.</p> </li> </ul> <note> <p>When revoking access, the hosted zone and the Amazon VPC must belong to the same partition. A partition is a group of Amazon Web Services Regions. Each Amazon Web Services account is scoped to one partition.</p> <p>The following are the supported partitions:</p> <ul> <li> <p> <code>aws</code> - Amazon Web Services Regions</p> </li> <li> <p> <code>aws-cn</code> - China Regions</p> </li> <li> <p> <code>aws-us-gov</code> - Amazon Web Services GovCloud (US) Region</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Access Management</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/disassociatevpc"
						}
					}
				},
				{
					"name": "Enable Hosted Zone DNSSEC",
					"value": "Enable Hosted Zone DNSSEC",
					"action": "Enable Hosted Zone DNSSEC",
					"description": "Enables DNSSEC signing in a specific hosted zone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/enable-dnssec"
						}
					}
				},
				{
					"name": "Get Account Limit",
					"value": "Get Account Limit",
					"action": "Get Account Limit",
					"description": "<p>Gets the specified limit for the current account, for example, the maximum number of health checks that you can create using the account.</p> <p>For the default limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html\">Limits</a> in the <i>Amazon Route 53 Developer Guide</i>. To request a higher limit, <a href=\"https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-route53\">open a case</a>.</p> <note> <p>You can also view account limits in Amazon Web Services Trusted Advisor. Sign in to the Amazon Web Services Management Console and open the Trusted Advisor console at <a href=\"https://console.aws.amazon.com/trustedadvisor\">https://console.aws.amazon.com/trustedadvisor/</a>. Then choose <b>Service limits</b> in the navigation pane.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/accountlimit/{{$parameter[\"Type\"]}}"
						}
					}
				},
				{
					"name": "Get Change",
					"value": "Get Change",
					"action": "Get Change",
					"description": "<p>Returns the current status of a change batch request. The status is one of the following values:</p> <ul> <li> <p> <code>PENDING</code> indicates that the changes in this request have not propagated to all Amazon Route 53 DNS servers. This is the initial status of all change batch requests.</p> </li> <li> <p> <code>INSYNC</code> indicates that the changes have propagated to all Route 53 DNS servers. </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/change/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Get Checker Ip Ranges",
					"value": "Get Checker Ip Ranges",
					"action": "Get Checker Ip Ranges",
					"description": "<p>Route 53 does not perform authorization for this API because it retrieves information that is already available to the public.</p> <important> <p> <code>GetCheckerIpRanges</code> still works, but we recommend that you download ip-ranges.json, which includes IP address ranges for all Amazon Web Services services. For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-ip-addresses.html\">IP Address Ranges of Amazon Route 53 Servers</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/checkeripranges"
						}
					}
				},
				{
					"name": "Get DNSSEC",
					"value": "Get DNSSEC",
					"action": "Get DNSSEC",
					"description": "Returns information about DNSSEC for a specific hosted zone, including the key-signing keys (KSKs) in the hosted zone.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/dnssec"
						}
					}
				},
				{
					"name": "Get Geo Location",
					"value": "Get Geo Location",
					"action": "Get Geo Location",
					"description": "<p>Gets information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets.</p> <p>Route 53 does not perform authorization for this API because it retrieves information that is already available to the public.</p> <p>Use the following syntax to determine whether a continent is supported for geolocation:</p> <p> <code>GET /2013-04-01/geolocation?continentcode=<i>two-letter abbreviation for a continent</i> </code> </p> <p>Use the following syntax to determine whether a country is supported for geolocation:</p> <p> <code>GET /2013-04-01/geolocation?countrycode=<i>two-character country code</i> </code> </p> <p>Use the following syntax to determine whether a subdivision of a country is supported for geolocation:</p> <p> <code>GET /2013-04-01/geolocation?countrycode=<i>two-character country code</i>&amp;subdivisioncode=<i>subdivision code</i> </code> </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/geolocation"
						}
					}
				},
				{
					"name": "Get Health Check Count",
					"value": "Get Health Check Count",
					"action": "Get Health Check Count",
					"description": "Retrieves the number of health checks that are associated with the current Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/healthcheckcount"
						}
					}
				},
				{
					"name": "Get Health Check Last Failure Reason",
					"value": "Get Health Check Last Failure Reason",
					"action": "Get Health Check Last Failure Reason",
					"description": "Gets the reason that a specified health check failed most recently.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/healthcheck/{{$parameter[\"HealthCheckId\"]}}/lastfailurereason"
						}
					}
				},
				{
					"name": "Get Health Check Status",
					"value": "Get Health Check Status",
					"action": "Get Health Check Status",
					"description": "<p>Gets status of a specified health check. </p> <important> <p>This API is intended for use during development to diagnose behavior. It doesn’t support production use-cases with high query rates that require immediate and actionable responses.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/healthcheck/{{$parameter[\"HealthCheckId\"]}}/status"
						}
					}
				},
				{
					"name": "Get Hosted Zone Count",
					"value": "Get Hosted Zone Count",
					"action": "Get Hosted Zone Count",
					"description": "Retrieves the number of hosted zones that are associated with the current Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzonecount"
						}
					}
				},
				{
					"name": "Get Hosted Zone Limit",
					"value": "Get Hosted Zone Limit",
					"action": "Get Hosted Zone Limit",
					"description": "<p>Gets the specified limit for a specified hosted zone, for example, the maximum number of records that you can create in the hosted zone. </p> <p>For the default limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html\">Limits</a> in the <i>Amazon Route 53 Developer Guide</i>. To request a higher limit, <a href=\"https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-route53\">open a case</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzonelimit/{{$parameter[\"Id\"]}}/{{$parameter[\"Type\"]}}"
						}
					}
				},
				{
					"name": "Get Reusable Delegation Set Limit",
					"value": "Get Reusable Delegation Set Limit",
					"action": "Get Reusable Delegation Set Limit",
					"description": "<p>Gets the maximum number of hosted zones that you can associate with the specified reusable delegation set.</p> <p>For the default limit, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html\">Limits</a> in the <i>Amazon Route 53 Developer Guide</i>. To request a higher limit, <a href=\"https://console.aws.amazon.com/support/home#/case/create?issueType=service-limit-increase&amp;limitType=service-code-route53\">open a case</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/reusabledelegationsetlimit/{{$parameter[\"Id\"]}}/{{$parameter[\"Type\"]}}"
						}
					}
				},
				{
					"name": "Get Traffic Policy Instance Count",
					"value": "Get Traffic Policy Instance Count",
					"action": "Get Traffic Policy Instance Count",
					"description": "Gets the number of traffic policy instances that are associated with the current Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicyinstancecount"
						}
					}
				},
				{
					"name": "List Cidr Blocks",
					"value": "List Cidr Blocks",
					"action": "List Cidr Blocks",
					"description": "Returns a paginated list of location objects and their CIDR blocks.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/cidrcollection/{{$parameter[\"CidrCollectionId\"]}}/cidrblocks"
						}
					}
				},
				{
					"name": "List Geo Locations",
					"value": "List Geo Locations",
					"action": "List Geo Locations",
					"description": "<p>Retrieves a list of supported geographic locations.</p> <p>Countries are listed first, and continents are listed last. If Amazon Route 53 supports subdivisions for a country (for example, states or provinces), the subdivisions for that country are listed in alphabetical order immediately after the corresponding country.</p> <p>Route 53 does not perform authorization for this API because it retrieves information that is already available to the public.</p> <p>For a list of supported geolocation codes, see the <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_GeoLocation.html\">GeoLocation</a> data type.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/geolocations"
						}
					}
				},
				{
					"name": "List Hosted Zones By Name",
					"value": "List Hosted Zones By Name",
					"action": "List Hosted Zones By Name",
					"description": "<p>Retrieves a list of your hosted zones in lexicographic order. The response includes a <code>HostedZones</code> child element for each hosted zone created by the current Amazon Web Services account. </p> <p> <code>ListHostedZonesByName</code> sorts hosted zones by name with the labels reversed. For example:</p> <p> <code>com.example.www.</code> </p> <p>Note the trailing dot, which can change the sort order in some circumstances.</p> <p>If the domain name includes escape characters or Punycode, <code>ListHostedZonesByName</code> alphabetizes the domain name using the escaped or Punycoded value, which is the format that Amazon Route 53 saves in its database. For example, to create a hosted zone for exämple.com, you specify ex\\344mple.com for the domain name. <code>ListHostedZonesByName</code> alphabetizes it as:</p> <p> <code>com.ex\\344mple.</code> </p> <p>The labels are reversed and alphabetized using the escaped value. For more information about valid domain name formats, including internationalized domain names, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html\">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Route 53 returns up to 100 items in each response. If you have a lot of hosted zones, use the <code>MaxItems</code> parameter to list them in groups of up to 100. The response includes values that help navigate from one group of <code>MaxItems</code> hosted zones to the next:</p> <ul> <li> <p>The <code>DNSName</code> and <code>HostedZoneId</code> elements in the response contain the values, if any, specified for the <code>dnsname</code> and <code>hostedzoneid</code> parameters in the request that produced the current response.</p> </li> <li> <p>The <code>MaxItems</code> element in the response contains the value, if any, that you specified for the <code>maxitems</code> parameter in the request that produced the current response.</p> </li> <li> <p>If the value of <code>IsTruncated</code> in the response is true, there are more hosted zones associated with the current Amazon Web Services account. </p> <p>If <code>IsTruncated</code> is false, this response includes the last hosted zone that is associated with the current account. The <code>NextDNSName</code> element and <code>NextHostedZoneId</code> elements are omitted from the response.</p> </li> <li> <p>The <code>NextDNSName</code> and <code>NextHostedZoneId</code> elements in the response contain the domain name and the hosted zone ID of the next hosted zone that is associated with the current Amazon Web Services account. If you want to list more hosted zones, make another call to <code>ListHostedZonesByName</code>, and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzonesbyname"
						}
					}
				},
				{
					"name": "List Hosted Zones By VPC",
					"value": "List Hosted Zones By VPC",
					"action": "List Hosted Zones By VPC",
					"description": "<p>Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account or Amazon Web Services service owns the hosted zones. The <code>HostedZoneOwner</code> structure in the response contains one of the following values:</p> <ul> <li> <p>An <code>OwningAccount</code> element, which contains the account number of either the current Amazon Web Services account or another Amazon Web Services account. Some services, such as Cloud Map, create hosted zones using the current account. </p> </li> <li> <p>An <code>OwningService</code> element, which identifies the Amazon Web Services service that created and owns the hosted zone. For example, if a hosted zone was created by Amazon Elastic File System (Amazon EFS), the value of <code>Owner</code> is <code>efs.amazonaws.com</code>. </p> </li> </ul> <note> <p>When listing private hosted zones, the hosted zone and the Amazon VPC must belong to the same partition where the hosted zones were created. A partition is a group of Amazon Web Services Regions. Each Amazon Web Services account is scoped to one partition.</p> <p>The following are the supported partitions:</p> <ul> <li> <p> <code>aws</code> - Amazon Web Services Regions</p> </li> <li> <p> <code>aws-cn</code> - China Regions</p> </li> <li> <p> <code>aws-us-gov</code> - Amazon Web Services GovCloud (US) Region</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Access Management</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzonesbyvpc#vpcid&vpcregion"
						}
					}
				},
				{
					"name": "List Resource Record Sets",
					"value": "List Resource Record Sets",
					"action": "List Resource Record Sets",
					"description": "<p>Lists the resource record sets in a specified hosted zone.</p> <p> <code>ListResourceRecordSets</code> returns up to 300 resource record sets at a time in ASCII order, beginning at a position specified by the <code>name</code> and <code>type</code> elements.</p> <p> <b>Sort order</b> </p> <p> <code>ListResourceRecordSets</code> sorts results first by DNS name with the labels reversed, for example:</p> <p> <code>com.example.www.</code> </p> <p>Note the trailing dot, which can change the sort order when the record name contains characters that appear before <code>.</code> (decimal 46) in the ASCII table. These characters include the following: <code>! \" # $ % &amp; ' ( ) * + , -</code> </p> <p>When multiple records have the same DNS name, <code>ListResourceRecordSets</code> sorts results by the record type.</p> <p> <b>Specifying where to start listing records</b> </p> <p>You can use the name and type elements to specify the resource record set that the list begins with:</p> <dl> <dt>If you do not specify Name or Type</dt> <dd> <p>The results begin with the first resource record set that the hosted zone contains.</p> </dd> <dt>If you specify Name but not Type</dt> <dd> <p>The results begin with the first resource record set in the list whose name is greater than or equal to <code>Name</code>.</p> </dd> <dt>If you specify Type but not Name</dt> <dd> <p>Amazon Route 53 returns the <code>InvalidInput</code> error.</p> </dd> <dt>If you specify both Name and Type</dt> <dd> <p>The results begin with the first resource record set in the list whose name is greater than or equal to <code>Name</code>, and whose type is greater than or equal to <code>Type</code>.</p> </dd> </dl> <p> <b>Resource record sets that are PENDING</b> </p> <p>This action returns the most current version of the records. This includes records that are <code>PENDING</code>, and that are not yet available on all Route 53 DNS servers.</p> <p> <b>Changing resource record sets</b> </p> <p>To ensure that you get an accurate listing of the resource record sets for a hosted zone at a point in time, do not submit a <code>ChangeResourceRecordSets</code> request while you're paging through the results of a <code>ListResourceRecordSets</code> request. If you do, some pages may display results without the latest changes while other pages display results with the latest changes.</p> <p> <b>Displaying the next page of results</b> </p> <p>If a <code>ListResourceRecordSets</code> command returns more than one page of results, the value of <code>IsTruncated</code> is <code>true</code>. To display the next page of results, get the values of <code>NextRecordName</code>, <code>NextRecordType</code>, and <code>NextRecordIdentifier</code> (if any) from the response. Then submit another <code>ListResourceRecordSets</code> request, and specify those values for <code>StartRecordName</code>, <code>StartRecordType</code>, and <code>StartRecordIdentifier</code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/hostedzone/{{$parameter[\"Id\"]}}/rrset"
						}
					}
				},
				{
					"name": "List Tags For Resources",
					"value": "List Tags For Resources",
					"action": "List Tags For Resources",
					"description": "<p>Lists tags for up to 10 health checks or hosted zones.</p> <p>For information about using tags for cost allocation, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html\">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2013-04-01/tags/{{$parameter[\"ResourceType\"]}}"
						}
					}
				},
				{
					"name": "List Traffic Policies",
					"value": "List Traffic Policies",
					"action": "List Traffic Policies",
					"description": "<p>Gets information about the latest version for every traffic policy that is associated with the current Amazon Web Services account. Policies are listed in the order that they were created in. </p> <p>For information about how of deleting a traffic policy affects the response from <code>ListTrafficPolicies</code>, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteTrafficPolicy.html\">DeleteTrafficPolicy</a>. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicies"
						}
					}
				},
				{
					"name": "List Traffic Policy Instances",
					"value": "List Traffic Policy Instances",
					"action": "List Traffic Policy Instances",
					"description": "<p>Gets information about the traffic policy instances that you created by using the current Amazon Web Services account.</p> <note> <p>After you submit an <code>UpdateTrafficPolicyInstance</code> request, there's a brief delay while Amazon Route 53 creates the resource record sets that are specified in the traffic policy definition. For more information, see the <code>State</code> response element.</p> </note> <p>Route 53 returns a maximum of 100 items in each response. If you have a lot of traffic policy instances, you can use the <code>MaxItems</code> parameter to list them in groups of up to 100.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicyinstances"
						}
					}
				},
				{
					"name": "List Traffic Policy Instances By Hosted Zone",
					"value": "List Traffic Policy Instances By Hosted Zone",
					"action": "List Traffic Policy Instances By Hosted Zone",
					"description": "<p>Gets information about the traffic policy instances that you created in a specified hosted zone.</p> <note> <p>After you submit a <code>CreateTrafficPolicyInstance</code> or an <code>UpdateTrafficPolicyInstance</code> request, there's a brief delay while Amazon Route 53 creates the resource record sets that are specified in the traffic policy definition. For more information, see the <code>State</code> response element.</p> </note> <p>Route 53 returns a maximum of 100 items in each response. If you have a lot of traffic policy instances, you can use the <code>MaxItems</code> parameter to list them in groups of up to 100.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicyinstances/hostedzone#id"
						}
					}
				},
				{
					"name": "List Traffic Policy Instances By Policy",
					"value": "List Traffic Policy Instances By Policy",
					"action": "List Traffic Policy Instances By Policy",
					"description": "<p>Gets information about the traffic policy instances that you created by using a specify traffic policy version.</p> <note> <p>After you submit a <code>CreateTrafficPolicyInstance</code> or an <code>UpdateTrafficPolicyInstance</code> request, there's a brief delay while Amazon Route 53 creates the resource record sets that are specified in the traffic policy definition. For more information, see the <code>State</code> response element.</p> </note> <p>Route 53 returns a maximum of 100 items in each response. If you have a lot of traffic policy instances, you can use the <code>MaxItems</code> parameter to list them in groups of up to 100.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicyinstances/trafficpolicy#id&version"
						}
					}
				},
				{
					"name": "List Traffic Policy Versions",
					"value": "List Traffic Policy Versions",
					"action": "List Traffic Policy Versions",
					"description": "<p>Gets information about all of the versions for a specified traffic policy.</p> <p>Traffic policy versions are listed in numerical order by <code>VersionNumber</code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/trafficpolicies/{{$parameter[\"Id\"]}}/versions"
						}
					}
				},
				{
					"name": "Test DNS Answer",
					"value": "Test DNS Answer",
					"action": "Test DNS Answer",
					"description": "<p>Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. </p> <p>This call only supports querying public hosted zones.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2013-04-01/testdnsanswer#hostedzoneid&recordname&recordtype"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /2013-04-01/keysigningkey/{HostedZoneId}/{Name}/activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hosted Zone ID",
			"name": "HostedZoneId",
			"required": true,
			"description": "A unique string used to identify a hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Activate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/associatevpc",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate VPC With Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "<p>The ID of the private hosted zone that you want to associate an Amazon VPC with.</p> <p>Note that you can't associate a VPC with a hosted zone that doesn't have an existing VPC association.</p>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate VPC With Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/associatevpc<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate VPC With Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate VPC With Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/cidrcollection/{CidrCollectionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "Cidr Collection ID",
			"name": "CidrCollectionId",
			"required": true,
			"description": "The UUID of the CIDR collection to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/cidrcollection/{CidrCollectionId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/cidrcollection/{CidrCollectionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "Cidr Collection ID",
			"name": "CidrCollectionId",
			"required": true,
			"description": "The UUID of the collection to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/cidrcollection/{CidrCollectionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "Cidr Collection ID",
			"name": "CidrCollectionId",
			"required": true,
			"description": "The CIDR collection ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "Nexttoken",
			"name": "nexttoken",
			"description": "<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nexttoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "Maxresults",
			"name": "maxresults",
			"description": "The maximum number of CIDR collection locations to return in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxresults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Locations"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/rrset/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the hosted zone that contains the resource record sets that you want to change.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/rrset/<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/tags/{ResourceType}/{ResourceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "ResourceType",
			"required": true,
			"description": "<p>The type of the resource.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>",
			"default": "healthcheck",
			"type": "options",
			"options": [
				{
					"name": "Healthcheck",
					"value": "healthcheck"
				},
				{
					"name": "Hostedzone",
					"value": "hostedzone"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource ID",
			"name": "ResourceId",
			"required": true,
			"description": "The ID of the resource for which you want to add, change, or delete tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/tags/{ResourceType}/{ResourceId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/tags/{ResourceType}/{ResourceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "ResourceType",
			"required": true,
			"description": "<p>The type of the resource.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>",
			"default": "healthcheck",
			"type": "options",
			"options": [
				{
					"name": "Healthcheck",
					"value": "healthcheck"
				},
				{
					"name": "Hostedzone",
					"value": "hostedzone"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource ID",
			"name": "ResourceId",
			"required": true,
			"description": "The ID of the resource for which you want to retrieve tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/cidrcollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/cidrcollection<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cidr Collection"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/cidrcollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Collections"
					]
				}
			}
		},
		{
			"displayName": "Nexttoken",
			"name": "nexttoken",
			"description": "<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nexttoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Collections"
					]
				}
			}
		},
		{
			"displayName": "Maxresults",
			"name": "maxresults",
			"description": "The maximum number of CIDR collections to return in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxresults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Collections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Collections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Collections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Collections"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/healthcheck",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Health Check"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/healthcheck<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Health Check"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Health Check"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/healthcheck",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Health Checks"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "marker",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more health checks. To get another group, submit another <code>ListHealthChecks</code> request. </p> <p>For the value of <code>marker</code>, specify the value of <code>NextMarker</code> from the previous response, which is the ID of the first health check that Amazon Route 53 will return if you submit another request.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more health checks to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Health Checks"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The maximum number of health checks that you want <code>ListHealthChecks</code> to return in response to the current request. Amazon Route 53 returns a maximum of 100 items. If you set <code>MaxItems</code> to a value greater than 100, Route 53 returns only the first 100 health checks. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Health Checks"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Health Checks"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Health Checks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Health Checks"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "marker",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more hosted zones. To get more hosted zones, submit another <code>ListHostedZones</code> request. </p> <p>For the value of <code>marker</code>, specify the value of <code>NextMarker</code> from the previous response, which is the ID of the first hosted zone that Amazon Route 53 will return if you submit another request.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more hosted zones to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "(Optional) The maximum number of hosted zones that you want Amazon Route 53 to return. If you have more than <code>maxitems</code> hosted zones, the value of <code>IsTruncated</code> in the response is <code>true</code>, and the value of <code>NextMarker</code> is the hosted zone ID of the first hosted zone that Route 53 will return if you submit another request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "Delegationsetid",
			"name": "delegationsetid",
			"description": "If you're using reusable delegation sets and you want to list all of the hosted zones that are associated with a reusable delegation set, specify the ID of that reusable delegation set. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "delegationsetid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/keysigningkey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/keysigningkey<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/queryloggingconfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/queryloggingconfig<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/queryloggingconfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "Hostedzoneid",
			"name": "hostedzoneid",
			"description": "<p>(Optional) If you want to list the query logging configuration that is associated with a hosted zone, specify the ID in <code>HostedZoneId</code>. </p> <p>If you don't specify a hosted zone ID, <code>ListQueryLoggingConfigs</code> returns all of the configurations that are associated with the current Amazon Web Services account.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hostedzoneid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "Nexttoken",
			"name": "nexttoken",
			"description": "<p>(Optional) If the current Amazon Web Services account has more than <code>MaxResults</code> query logging configurations, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p>For the first <code>ListQueryLoggingConfigs</code> request, omit this value.</p> <p>For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nexttoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "Maxresults",
			"name": "maxresults",
			"description": "<p>(Optional) The maximum number of query logging configurations that you want Amazon Route 53 to return in response to the current request. If the current Amazon Web Services account has more than <code>MaxResults</code> configurations, use the value of <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListQueryLoggingConfigs.html#API_ListQueryLoggingConfigs_RequestSyntax\">NextToken</a> in the response to get the next page of results.</p> <p>If you don't specify a value for <code>MaxResults</code>, Route 53 returns up to 100 configurations.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxresults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Query Logging Configs"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/delegationset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/delegationset<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/delegationset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reusable Delegation Sets"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "marker",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more reusable delegation sets. To get another group, submit another <code>ListReusableDelegationSets</code> request. </p> <p>For the value of <code>marker</code>, specify the value of <code>NextMarker</code> from the previous response, which is the ID of the first reusable delegation set that Amazon Route 53 will return if you submit another request.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more reusable delegation sets to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reusable Delegation Sets"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The number of reusable delegation sets that you want Amazon Route 53 to return in the response to this request. If you specify a value greater than 100, Route 53 returns only the first 100 reusable delegation sets.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reusable Delegation Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reusable Delegation Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicy<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicyinstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicyinstance<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicy/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the traffic policy for which you want to create a new version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Version"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicy/{Id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Policy Version"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/authorizevpcassociation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the private hosted zone that you want to authorize associating a VPC with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/authorizevpcassociation<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzone/{Id}/authorizevpcassociation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPC Association Authorizations"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the hosted zone for which you want a list of VPCs that can be associated with the hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPC Association Authorizations"
					]
				}
			}
		},
		{
			"displayName": "Nexttoken",
			"name": "nexttoken",
			"description": " <i>Optional</i>: If a response includes a <code>NextToken</code> element, there are more VPCs that can be associated with the specified hosted zone. To get the next page of results, submit another request, and include the value of <code>NextToken</code> from the response in the <code>nexttoken</code> parameter in another <code>ListVPCAssociationAuthorizations</code> request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nexttoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPC Association Authorizations"
					]
				}
			}
		},
		{
			"displayName": "Maxresults",
			"name": "maxresults",
			"description": " <i>Optional</i>: An integer that specifies the maximum number of VPCs that you want Amazon Route 53 to return. If you don't specify a value for <code>MaxResults</code>, Route 53 returns up to 50 VPCs per page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxresults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPC Association Authorizations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List VPC Association Authorizations"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/keysigningkey/{HostedZoneId}/{Name}/deactivate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deactivate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hosted Zone ID",
			"name": "HostedZoneId",
			"required": true,
			"description": "A unique string used to identify a hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deactivate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "A string used to identify a key-signing key (KSK).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deactivate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deactivate Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/healthcheck/{HealthCheckId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Health Check"
					]
				}
			}
		},
		{
			"displayName": "Health Check ID",
			"name": "HealthCheckId",
			"required": true,
			"description": "The ID of the health check that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Health Check"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Health Check"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/healthcheck/{HealthCheckId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check"
					]
				}
			}
		},
		{
			"displayName": "Health Check ID",
			"name": "HealthCheckId",
			"required": true,
			"description": "The identifier that Amazon Route 53 assigned to the health check when you created it. When you add or update a resource record set, you use this value to specify which health check to use. The value can be up to 64 characters long.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/healthcheck/{HealthCheckId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Health Check"
					]
				}
			}
		},
		{
			"displayName": "Health Check ID",
			"name": "HealthCheckId",
			"required": true,
			"description": "The ID for the health check for which you want detailed information. When you created the health check, <code>CreateHealthCheck</code> returned the ID in the response, in the <code>HealthCheckId</code> element.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Health Check"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/healthcheck/{HealthCheckId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Health Check"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Health Check"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/hostedzone/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the hosted zone you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzone/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the hosted zone that you want to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hosted Zone Comment"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID for the hosted zone that you want to update the comment for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hosted Zone Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hosted Zone Comment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hosted Zone Comment"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/keysigningkey/{HostedZoneId}/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hosted Zone ID",
			"name": "HostedZoneId",
			"required": true,
			"description": "A unique string used to identify a hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "A string used to identify a key-signing key (KSK).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Signing Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/queryloggingconfig/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the configuration that you want to delete. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/queryloggingconfig/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the configuration for DNS query logging that you want to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Query Logging Config"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/delegationset/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the reusable delegation set that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/delegationset/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the reusable delegation set that you want to get a list of name servers for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/trafficpolicy/{Id}/{Version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the traffic policy that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"description": "The version number of the traffic policy that you want to delete.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicy/{Id}/{Version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the traffic policy that you want to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"description": "The version number of the traffic policy that you want to get information about.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicy/{Id}/{Version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Comment"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The value of <code>Id</code> for the traffic policy that you want to update the comment for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Comment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"description": "The value of <code>Version</code> for the traffic policy that you want to update the comment for.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicy/{Id}/{Version}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Comment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Comment"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2013-04-01/trafficpolicyinstance/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "<p>The ID of the traffic policy instance that you want to delete. </p> <important> <p>When you delete a traffic policy instance, Amazon Route 53 also deletes all of the resource record sets that were created when you created the traffic policy instance.</p> </important>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicyinstance/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the traffic policy instance that you want to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicyinstance/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the traffic policy instance that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/trafficpolicyinstance/{Id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Policy Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/deauthorizevpcassociation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "When removing authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account, the ID of the hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/deauthorizevpcassociation<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete VPC Association Authorization"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/disable-dnssec",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Hosted Zone DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "A unique string used to identify a hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Hosted Zone DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Hosted Zone DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/disassociatevpc",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate VPC From Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the private hosted zone that you want to disassociate a VPC from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate VPC From Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/disassociatevpc<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate VPC From Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate VPC From Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/hostedzone/{Id}/enable-dnssec",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Hosted Zone DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "A unique string used to identify a hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Hosted Zone DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Hosted Zone DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/accountlimit/{Type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account Limit"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"required": true,
			"description": "<p>The limit that you want to get. Valid values include the following:</p> <ul> <li> <p> <b>MAX_HEALTH_CHECKS_BY_OWNER</b>: The maximum number of health checks that you can create using the current account.</p> </li> <li> <p> <b>MAX_HOSTED_ZONES_BY_OWNER</b>: The maximum number of hosted zones that you can create using the current account.</p> </li> <li> <p> <b>MAX_REUSABLE_DELEGATION_SETS_BY_OWNER</b>: The maximum number of reusable delegation sets that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICIES_BY_OWNER</b>: The maximum number of traffic policies that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER</b>: The maximum number of traffic policy instances that you can create using the current account. (Traffic policy instances are referred to as traffic flow policy records in the Amazon Route 53 console.)</p> </li> </ul>",
			"default": "MAX_HEALTH_CHECKS_BY_OWNER",
			"type": "options",
			"options": [
				{
					"name": "MAX HEALTH CHECKS BY OWNER",
					"value": "MAX_HEALTH_CHECKS_BY_OWNER"
				},
				{
					"name": "MAX HOSTED ZONES BY OWNER",
					"value": "MAX_HOSTED_ZONES_BY_OWNER"
				},
				{
					"name": "MAX TRAFFIC POLICY INSTANCES BY OWNER",
					"value": "MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER"
				},
				{
					"name": "MAX REUSABLE DELEGATION SETS BY OWNER",
					"value": "MAX_REUSABLE_DELEGATION_SETS_BY_OWNER"
				},
				{
					"name": "MAX TRAFFIC POLICIES BY OWNER",
					"value": "MAX_TRAFFIC_POLICIES_BY_OWNER"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account Limit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account Limit"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/change/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Change"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the change batch request. The value that you specify here is the value that <code>ChangeResourceRecordSets</code> returned in the <code>Id</code> element when you submitted the request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Change"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Change"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/checkeripranges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Checker Ip Ranges"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Checker Ip Ranges"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzone/{Id}/dnssec",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "A unique string used to identify a hosted zone.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get DNSSEC"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/geolocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Geo Location"
					]
				}
			}
		},
		{
			"displayName": "Continentcode",
			"name": "continentcode",
			"description": "<p>For geolocation resource record sets, a two-letter abbreviation that identifies a continent. Amazon Route 53 supports the following continent codes:</p> <ul> <li> <p> <b>AF</b>: Africa</p> </li> <li> <p> <b>AN</b>: Antarctica</p> </li> <li> <p> <b>AS</b>: Asia</p> </li> <li> <p> <b>EU</b>: Europe</p> </li> <li> <p> <b>OC</b>: Oceania</p> </li> <li> <p> <b>NA</b>: North America</p> </li> <li> <p> <b>SA</b>: South America</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "continentcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Geo Location"
					]
				}
			}
		},
		{
			"displayName": "Countrycode",
			"name": "countrycode",
			"description": "Amazon Route 53 uses the two-letter country codes that are specified in <a href=\"https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2\">ISO standard 3166-1 alpha-2</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "countrycode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Geo Location"
					]
				}
			}
		},
		{
			"displayName": "Subdivisioncode",
			"name": "subdivisioncode",
			"description": "The code for the subdivision, such as a particular state within the United States. For a list of US state abbreviations, see <a href=\"https://pe.usps.com/text/pub28/28apb.htm\">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. For a list of all supported subdivision codes, use the <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListGeoLocations.html\">ListGeoLocations</a> API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "subdivisioncode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Geo Location"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Geo Location"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/healthcheckcount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Count"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Count"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/healthcheck/{HealthCheckId}/lastfailurereason",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Last Failure Reason"
					]
				}
			}
		},
		{
			"displayName": "Health Check ID",
			"name": "HealthCheckId",
			"required": true,
			"description": "<p>The ID for the health check for which you want the last failure reason. When you created the health check, <code>CreateHealthCheck</code> returned the ID in the response, in the <code>HealthCheckId</code> element.</p> <note> <p>If you want to get the last failure reason for a calculated health check, you must use the Amazon Route 53 console or the CloudWatch console. You can't use <code>GetHealthCheckLastFailureReason</code> for a calculated health check.</p> </note>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Last Failure Reason"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Last Failure Reason"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/healthcheck/{HealthCheckId}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Status"
					]
				}
			}
		},
		{
			"displayName": "Health Check ID",
			"name": "HealthCheckId",
			"required": true,
			"description": "<p>The ID for the health check that you want the current status for. When you created the health check, <code>CreateHealthCheck</code> returned the ID in the response, in the <code>HealthCheckId</code> element.</p> <note> <p>If you want to check the status of a calculated health check, you must use the Amazon Route 53 console or the CloudWatch console. You can't use <code>GetHealthCheckStatus</code> to get the status of a calculated health check.</p> </note>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Health Check Status"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzonecount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone Count"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone Count"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzonelimit/{Id}/{Type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone Limit"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"required": true,
			"description": "<p>The limit that you want to get. Valid values include the following:</p> <ul> <li> <p> <b>MAX_RRSETS_BY_ZONE</b>: The maximum number of records that you can create in the specified hosted zone.</p> </li> <li> <p> <b>MAX_VPCS_ASSOCIATED_BY_ZONE</b>: The maximum number of Amazon VPCs that you can associate with the specified private hosted zone.</p> </li> </ul>",
			"default": "MAX_RRSETS_BY_ZONE",
			"type": "options",
			"options": [
				{
					"name": "MAX RRSETS BY ZONE",
					"value": "MAX_RRSETS_BY_ZONE"
				},
				{
					"name": "MAX VPCS ASSOCIATED BY ZONE",
					"value": "MAX_VPCS_ASSOCIATED_BY_ZONE"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone Limit"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the hosted zone that you want to get a limit for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone Limit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Hosted Zone Limit"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/reusabledelegationsetlimit/{Id}/{Type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set Limit"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"required": true,
			"description": "Specify <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code> to get the maximum number of hosted zones that you can associate with the specified reusable delegation set.",
			"default": "MAX_ZONES_BY_REUSABLE_DELEGATION_SET",
			"type": "options",
			"options": [
				{
					"name": "MAX ZONES BY REUSABLE DELEGATION SET",
					"value": "MAX_ZONES_BY_REUSABLE_DELEGATION_SET"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set Limit"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the delegation set that you want to get the limit for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set Limit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Reusable Delegation Set Limit"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicyinstancecount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy Instance Count"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Policy Instance Count"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/cidrcollection/{CidrCollectionId}/cidrblocks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Cidr Collection ID",
			"name": "CidrCollectionId",
			"required": true,
			"description": "The UUID of the CIDR collection.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"description": "The name of the CIDR collection location.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "location",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Nexttoken",
			"name": "nexttoken",
			"description": "An opaque pagination token to indicate where the service is to begin enumerating results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nexttoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Maxresults",
			"name": "maxresults",
			"description": "Maximum number of results you want returned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxresults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Cidr Blocks"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/geolocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Geo Locations"
					]
				}
			}
		},
		{
			"displayName": "Startcontinentcode",
			"name": "startcontinentcode",
			"description": "<p>The code for the continent with which you want to start listing locations that Amazon Route 53 supports for geolocation. If Route 53 has already returned a page or more of results, if <code>IsTruncated</code> is true, and if <code>NextContinentCode</code> from the previous response has a value, enter that value in <code>startcontinentcode</code> to return the next page of results.</p> <p>Include <code>startcontinentcode</code> only if you want to list continents. Don't include <code>startcontinentcode</code> when you're listing countries or countries with their subdivisions.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startcontinentcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Geo Locations"
					]
				}
			}
		},
		{
			"displayName": "Startcountrycode",
			"name": "startcountrycode",
			"description": "The code for the country with which you want to start listing locations that Amazon Route 53 supports for geolocation. If Route 53 has already returned a page or more of results, if <code>IsTruncated</code> is <code>true</code>, and if <code>NextCountryCode</code> from the previous response has a value, enter that value in <code>startcountrycode</code> to return the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startcountrycode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Geo Locations"
					]
				}
			}
		},
		{
			"displayName": "Startsubdivisioncode",
			"name": "startsubdivisioncode",
			"description": "<p>The code for the state of the United States with which you want to start listing locations that Amazon Route 53 supports for geolocation. If Route 53 has already returned a page or more of results, if <code>IsTruncated</code> is <code>true</code>, and if <code>NextSubdivisionCode</code> from the previous response has a value, enter that value in <code>startsubdivisioncode</code> to return the next page of results.</p> <p>To list subdivisions (U.S. states), you must include both <code>startcountrycode</code> and <code>startsubdivisioncode</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startsubdivisioncode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Geo Locations"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "(Optional) The maximum number of geolocations to be included in the response body for this request. If more than <code>maxitems</code> geolocations remain to be listed, then the value of the <code>IsTruncated</code> element in the response is <code>true</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Geo Locations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Geo Locations"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzonesbyname",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By Name"
					]
				}
			}
		},
		{
			"displayName": "Dnsname",
			"name": "dnsname",
			"description": "(Optional) For your first request to <code>ListHostedZonesByName</code>, include the <code>dnsname</code> parameter only if you want to specify the name of the first hosted zone in the response. If you don't include the <code>dnsname</code> parameter, Amazon Route 53 returns all of the hosted zones that were created by the current Amazon Web Services account, in ASCII order. For subsequent requests, include both <code>dnsname</code> and <code>hostedzoneid</code> parameters. For <code>dnsname</code>, specify the value of <code>NextDNSName</code> from the previous response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dnsname",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By Name"
					]
				}
			}
		},
		{
			"displayName": "Hostedzoneid",
			"name": "hostedzoneid",
			"description": "<p>(Optional) For your first request to <code>ListHostedZonesByName</code>, do not include the <code>hostedzoneid</code> parameter.</p> <p>If you have more hosted zones than the value of <code>maxitems</code>, <code>ListHostedZonesByName</code> returns only the first <code>maxitems</code> hosted zones. To get the next group of <code>maxitems</code> hosted zones, submit another request to <code>ListHostedZonesByName</code> and include both <code>dnsname</code> and <code>hostedzoneid</code> parameters. For the value of <code>hostedzoneid</code>, specify the value of the <code>NextHostedZoneId</code> element from the previous response.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hostedzoneid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By Name"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The maximum number of hosted zones to be included in the response body for this request. If you have more than <code>maxitems</code> hosted zones, then the value of the <code>IsTruncated</code> element in the response is true, and the values of <code>NextDNSName</code> and <code>NextHostedZoneId</code> specify the first hosted zone in the next group of <code>maxitems</code> hosted zones. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By Name"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzonesbyvpc#vpcid&vpcregion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By VPC"
					]
				}
			}
		},
		{
			"displayName": "Vpcid",
			"name": "vpcid",
			"required": true,
			"description": "The ID of the Amazon VPC that you want to list hosted zones for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vpcid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By VPC"
					]
				}
			}
		},
		{
			"displayName": "Vpcregion",
			"name": "vpcregion",
			"required": true,
			"description": "For the Amazon VPC that you specified for <code>VPCId</code>, the Amazon Web Services Region that you created the VPC in. ",
			"default": "us-east-1",
			"type": "options",
			"options": [
				{
					"name": "Us East 1",
					"value": "us-east-1"
				},
				{
					"name": "Us East 2",
					"value": "us-east-2"
				},
				{
					"name": "Us West 1",
					"value": "us-west-1"
				},
				{
					"name": "Us West 2",
					"value": "us-west-2"
				},
				{
					"name": "Eu West 1",
					"value": "eu-west-1"
				},
				{
					"name": "Eu West 2",
					"value": "eu-west-2"
				},
				{
					"name": "Eu West 3",
					"value": "eu-west-3"
				},
				{
					"name": "Eu Central 1",
					"value": "eu-central-1"
				},
				{
					"name": "Eu Central 2",
					"value": "eu-central-2"
				},
				{
					"name": "Ap East 1",
					"value": "ap-east-1"
				},
				{
					"name": "Me South 1",
					"value": "me-south-1"
				},
				{
					"name": "Us Gov West 1",
					"value": "us-gov-west-1"
				},
				{
					"name": "Us Gov East 1",
					"value": "us-gov-east-1"
				},
				{
					"name": "Us Iso East 1",
					"value": "us-iso-east-1"
				},
				{
					"name": "Us Iso West 1",
					"value": "us-iso-west-1"
				},
				{
					"name": "Us Isob East 1",
					"value": "us-isob-east-1"
				},
				{
					"name": "Me Central 1",
					"value": "me-central-1"
				},
				{
					"name": "Ap Southeast 1",
					"value": "ap-southeast-1"
				},
				{
					"name": "Ap Southeast 2",
					"value": "ap-southeast-2"
				},
				{
					"name": "Ap Southeast 3",
					"value": "ap-southeast-3"
				},
				{
					"name": "Ap South 1",
					"value": "ap-south-1"
				},
				{
					"name": "Ap South 2",
					"value": "ap-south-2"
				},
				{
					"name": "Ap Northeast 1",
					"value": "ap-northeast-1"
				},
				{
					"name": "Ap Northeast 2",
					"value": "ap-northeast-2"
				},
				{
					"name": "Ap Northeast 3",
					"value": "ap-northeast-3"
				},
				{
					"name": "Eu North 1",
					"value": "eu-north-1"
				},
				{
					"name": "Sa East 1",
					"value": "sa-east-1"
				},
				{
					"name": "Ca Central 1",
					"value": "ca-central-1"
				},
				{
					"name": "Cn North 1",
					"value": "cn-north-1"
				},
				{
					"name": "Af South 1",
					"value": "af-south-1"
				},
				{
					"name": "Eu South 1",
					"value": "eu-south-1"
				},
				{
					"name": "Eu South 2",
					"value": "eu-south-2"
				},
				{
					"name": "Ap Southeast 4",
					"value": "ap-southeast-4"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "vpcregion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By VPC"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "(Optional) The maximum number of hosted zones that you want Amazon Route 53 to return. If the specified VPC is associated with more than <code>MaxItems</code> hosted zones, the response includes a <code>NextToken</code> element. <code>NextToken</code> contains an encrypted token that identifies the first hosted zone that Route 53 will return if you submit another request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By VPC"
					]
				}
			}
		},
		{
			"displayName": "Nexttoken",
			"name": "nexttoken",
			"description": "<p>If the previous response included a <code>NextToken</code> element, the specified VPC is associated with more hosted zones. To get more hosted zones, submit another <code>ListHostedZonesByVPC</code> request. </p> <p>For the value of <code>NextToken</code>, specify the value of <code>NextToken</code> from the previous response.</p> <p>If the previous response didn't include a <code>NextToken</code> element, there are no more hosted zones to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nexttoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By VPC"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosted Zones By VPC"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/hostedzone/{Id}/rrset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "The ID of the hosted zone that contains the resource record sets that you want to list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "The first name in the lexicographic ordering of resource record sets that you want to list. If the specified record name doesn't exist, the results begin with the first resource record set that has a name greater than the value of <code>name</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "<p>The type of resource record set to begin the record listing from.</p> <p>Valid values for basic resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>MX</code> | <code>NAPTR</code> | <code>NS</code> | <code>PTR</code> | <code>SOA</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <p>Values for weighted, latency, geolocation, and failover resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <p>Values for alias resource record sets: </p> <ul> <li> <p> <b>API Gateway custom regional API or edge-optimized API</b>: A</p> </li> <li> <p> <b>CloudFront distribution</b>: A or AAAA</p> </li> <li> <p> <b>Elastic Beanstalk environment that has a regionalized subdomain</b>: A</p> </li> <li> <p> <b>Elastic Load Balancing load balancer</b>: A | AAAA</p> </li> <li> <p> <b>S3 bucket</b>: A</p> </li> <li> <p> <b>VPC interface VPC endpoint</b>: A</p> </li> <li> <p> <b>Another resource record set in this hosted zone:</b> The type of the resource record set that the alias references.</p> </li> </ul> <p>Constraint: Specifying <code>type</code> without specifying <code>name</code> returns an <code>InvalidInput</code> error.</p>",
			"default": "SOA",
			"type": "options",
			"options": [
				{
					"name": "SOA",
					"value": "SOA"
				},
				{
					"name": "A",
					"value": "A"
				},
				{
					"name": "TXT",
					"value": "TXT"
				},
				{
					"name": "NS",
					"value": "NS"
				},
				{
					"name": "CNAME",
					"value": "CNAME"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "NAPTR",
					"value": "NAPTR"
				},
				{
					"name": "PTR",
					"value": "PTR"
				},
				{
					"name": "SRV",
					"value": "SRV"
				},
				{
					"name": "SPF",
					"value": "SPF"
				},
				{
					"name": "AAAA",
					"value": "AAAA"
				},
				{
					"name": "CAA",
					"value": "CAA"
				},
				{
					"name": "DS",
					"value": "DS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Identifier",
			"name": "identifier",
			"description": " <i>Resource record sets that have a routing policy other than simple:</i> If results were truncated for a given DNS name and type, specify the value of <code>NextRecordIdentifier</code> from the previous response to get the next resource record set that has the current DNS name and type.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "identifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "(Optional) The maximum number of resource records sets to include in the response body for this request. If the response includes more than <code>maxitems</code> resource record sets, the value of the <code>IsTruncated</code> element in the response is <code>true</code>, and the values of the <code>NextRecordName</code> and <code>NextRecordType</code> elements in the response identify the first resource record set in the next group of <code>maxitems</code> resource record sets.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Start Record Name",
			"name": "StartRecordName",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartRecordName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Start Record Type",
			"name": "StartRecordType",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartRecordType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Start Record Identifier",
			"name": "StartRecordIdentifier",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartRecordIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Record Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/tags/{ResourceType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resources"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "ResourceType",
			"required": true,
			"description": "<p>The type of the resources.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>",
			"default": "healthcheck",
			"type": "options",
			"options": [
				{
					"name": "Healthcheck",
					"value": "healthcheck"
				},
				{
					"name": "Hostedzone",
					"value": "hostedzone"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /2013-04-01/tags/{ResourceType}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resources"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policies"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyid",
			"name": "trafficpolicyid",
			"description": "<p>(Conditional) For your first request to <code>ListTrafficPolicies</code>, don't include the <code>TrafficPolicyIdMarker</code> parameter.</p> <p>If you have more traffic policies than the value of <code>MaxItems</code>, <code>ListTrafficPolicies</code> returns only the first <code>MaxItems</code> traffic policies. To get the next group of policies, submit another request to <code>ListTrafficPolicies</code>. For the value of <code>TrafficPolicyIdMarker</code>, specify the value of <code>TrafficPolicyIdMarker</code> that was returned in the previous response.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policies"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "(Optional) The maximum number of traffic policies that you want Amazon Route 53 to return in response to this request. If you have more than <code>MaxItems</code> traffic policies, the value of <code>IsTruncated</code> in the response is <code>true</code>, and the value of <code>TrafficPolicyIdMarker</code> is the ID of the first traffic policy that Route 53 will return if you submit another request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicyinstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances"
					]
				}
			}
		},
		{
			"displayName": "Hostedzoneid",
			"name": "hostedzoneid",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstances</code> request. For the value of <code>HostedZoneId</code>, specify the value of <code>HostedZoneIdMarker</code> from the previous response, which is the hosted zone ID of the first traffic policy instance in the next group of traffic policy instances.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hostedzoneid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyinstancename",
			"name": "trafficpolicyinstancename",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstances</code> request. For the value of <code>trafficpolicyinstancename</code>, specify the value of <code>TrafficPolicyInstanceNameMarker</code> from the previous response, which is the name of the first traffic policy instance in the next group of traffic policy instances.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyinstancename",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyinstancetype",
			"name": "trafficpolicyinstancetype",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstances</code> request. For the value of <code>trafficpolicyinstancetype</code>, specify the value of <code>TrafficPolicyInstanceTypeMarker</code> from the previous response, which is the type of the first traffic policy instance in the next group of traffic policy instances.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "SOA",
			"type": "options",
			"options": [
				{
					"name": "SOA",
					"value": "SOA"
				},
				{
					"name": "A",
					"value": "A"
				},
				{
					"name": "TXT",
					"value": "TXT"
				},
				{
					"name": "NS",
					"value": "NS"
				},
				{
					"name": "CNAME",
					"value": "CNAME"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "NAPTR",
					"value": "NAPTR"
				},
				{
					"name": "PTR",
					"value": "PTR"
				},
				{
					"name": "SRV",
					"value": "SRV"
				},
				{
					"name": "SPF",
					"value": "SPF"
				},
				{
					"name": "AAAA",
					"value": "AAAA"
				},
				{
					"name": "CAA",
					"value": "CAA"
				},
				{
					"name": "DS",
					"value": "DS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyinstancetype",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The maximum number of traffic policy instances that you want Amazon Route 53 to return in response to a <code>ListTrafficPolicyInstances</code> request. If you have more than <code>MaxItems</code> traffic policy instances, the value of the <code>IsTruncated</code> element in the response is <code>true</code>, and the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> represent the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicyinstances/hostedzone#id",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the hosted zone that you want to list traffic policy instances for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyinstancename",
			"name": "trafficpolicyinstancename",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response is true, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstances</code> request. For the value of <code>trafficpolicyinstancename</code>, specify the value of <code>TrafficPolicyInstanceNameMarker</code> from the previous response, which is the name of the first traffic policy instance in the next group of traffic policy instances.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyinstancename",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyinstancetype",
			"name": "trafficpolicyinstancetype",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response is true, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstances</code> request. For the value of <code>trafficpolicyinstancetype</code>, specify the value of <code>TrafficPolicyInstanceTypeMarker</code> from the previous response, which is the type of the first traffic policy instance in the next group of traffic policy instances.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "SOA",
			"type": "options",
			"options": [
				{
					"name": "SOA",
					"value": "SOA"
				},
				{
					"name": "A",
					"value": "A"
				},
				{
					"name": "TXT",
					"value": "TXT"
				},
				{
					"name": "NS",
					"value": "NS"
				},
				{
					"name": "CNAME",
					"value": "CNAME"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "NAPTR",
					"value": "NAPTR"
				},
				{
					"name": "PTR",
					"value": "PTR"
				},
				{
					"name": "SRV",
					"value": "SRV"
				},
				{
					"name": "SPF",
					"value": "SPF"
				},
				{
					"name": "AAAA",
					"value": "AAAA"
				},
				{
					"name": "CAA",
					"value": "CAA"
				},
				{
					"name": "DS",
					"value": "DS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyinstancetype",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The maximum number of traffic policy instances to be included in the response body for this request. If you have more than <code>MaxItems</code> traffic policy instances, the value of the <code>IsTruncated</code> element in the response is <code>true</code>, and the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> represent the first traffic policy instance that Amazon Route 53 will return if you submit another request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Hosted Zone"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicyinstances/trafficpolicy#id&version",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the traffic policy for which you want to list traffic policy instances.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The version of the traffic policy for which you want to list traffic policy instances. The version must be associated with the traffic policy that is specified by <code>TrafficPolicyId</code>.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "Hostedzoneid",
			"name": "hostedzoneid",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstancesByPolicy</code> request. </p> <p>For the value of <code>hostedzoneid</code>, specify the value of <code>HostedZoneIdMarker</code> from the previous response, which is the hosted zone ID of the first traffic policy instance that Amazon Route 53 will return if you submit another request.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hostedzoneid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyinstancename",
			"name": "trafficpolicyinstancename",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstancesByPolicy</code> request.</p> <p>For the value of <code>trafficpolicyinstancename</code>, specify the value of <code>TrafficPolicyInstanceNameMarker</code> from the previous response, which is the name of the first traffic policy instance that Amazon Route 53 will return if you submit another request.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyinstancename",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyinstancetype",
			"name": "trafficpolicyinstancetype",
			"description": "<p>If the value of <code>IsTruncated</code> in the previous response was <code>true</code>, you have more traffic policy instances. To get more traffic policy instances, submit another <code>ListTrafficPolicyInstancesByPolicy</code> request.</p> <p>For the value of <code>trafficpolicyinstancetype</code>, specify the value of <code>TrafficPolicyInstanceTypeMarker</code> from the previous response, which is the name of the first traffic policy instance that Amazon Route 53 will return if you submit another request.</p> <p>If the value of <code>IsTruncated</code> in the previous response was <code>false</code>, there are no more traffic policy instances to get.</p>",
			"default": "SOA",
			"type": "options",
			"options": [
				{
					"name": "SOA",
					"value": "SOA"
				},
				{
					"name": "A",
					"value": "A"
				},
				{
					"name": "TXT",
					"value": "TXT"
				},
				{
					"name": "NS",
					"value": "NS"
				},
				{
					"name": "CNAME",
					"value": "CNAME"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "NAPTR",
					"value": "NAPTR"
				},
				{
					"name": "PTR",
					"value": "PTR"
				},
				{
					"name": "SRV",
					"value": "SRV"
				},
				{
					"name": "SPF",
					"value": "SPF"
				},
				{
					"name": "AAAA",
					"value": "AAAA"
				},
				{
					"name": "CAA",
					"value": "CAA"
				},
				{
					"name": "DS",
					"value": "DS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyinstancetype",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The maximum number of traffic policy instances to be included in the response body for this request. If you have more than <code>MaxItems</code> traffic policy instances, the value of the <code>IsTruncated</code> element in the response is <code>true</code>, and the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> represent the first traffic policy instance that Amazon Route 53 will return if you submit another request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Instances By Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/trafficpolicies/{Id}/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Versions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"required": true,
			"description": "Specify the value of <code>Id</code> of the traffic policy for which you want to list all versions.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Versions"
					]
				}
			}
		},
		{
			"displayName": "Trafficpolicyversion",
			"name": "trafficpolicyversion",
			"description": "<p>For your first request to <code>ListTrafficPolicyVersions</code>, don't include the <code>TrafficPolicyVersionMarker</code> parameter.</p> <p>If you have more traffic policy versions than the value of <code>MaxItems</code>, <code>ListTrafficPolicyVersions</code> returns only the first group of <code>MaxItems</code> versions. To get more traffic policy versions, submit another <code>ListTrafficPolicyVersions</code> request. For the value of <code>TrafficPolicyVersionMarker</code>, specify the value of <code>TrafficPolicyVersionMarker</code> in the previous response.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "trafficpolicyversion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Versions"
					]
				}
			}
		},
		{
			"displayName": "Maxitems",
			"name": "maxitems",
			"description": "The maximum number of traffic policy versions that you want Amazon Route 53 to include in the response body for this request. If the specified traffic policy has more than <code>MaxItems</code> versions, the value of <code>IsTruncated</code> in the response is <code>true</code>, and the value of the <code>TrafficPolicyVersionMarker</code> element is the ID of the first version that Route 53 will return if you submit another request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxitems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Policy Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /2013-04-01/testdnsanswer#hostedzoneid&recordname&recordtype",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Hostedzoneid",
			"name": "hostedzoneid",
			"required": true,
			"description": "The ID of the hosted zone that you want Amazon Route 53 to simulate a query for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hostedzoneid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Recordname",
			"name": "recordname",
			"required": true,
			"description": "The name of the resource record set that you want Amazon Route 53 to simulate a query for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "recordname",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Recordtype",
			"name": "recordtype",
			"required": true,
			"description": "The type of the resource record set.",
			"default": "SOA",
			"type": "options",
			"options": [
				{
					"name": "SOA",
					"value": "SOA"
				},
				{
					"name": "A",
					"value": "A"
				},
				{
					"name": "TXT",
					"value": "TXT"
				},
				{
					"name": "NS",
					"value": "NS"
				},
				{
					"name": "CNAME",
					"value": "CNAME"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "NAPTR",
					"value": "NAPTR"
				},
				{
					"name": "PTR",
					"value": "PTR"
				},
				{
					"name": "SRV",
					"value": "SRV"
				},
				{
					"name": "SPF",
					"value": "SPF"
				},
				{
					"name": "AAAA",
					"value": "AAAA"
				},
				{
					"name": "CAA",
					"value": "CAA"
				},
				{
					"name": "DS",
					"value": "DS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "recordtype",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Resolverip",
			"name": "resolverip",
			"description": "If you want to simulate a request from a specific DNS resolver, specify the IP address for that resolver. If you omit this value, <code>TestDnsAnswer</code> uses the IP address of a DNS resolver in the Amazon Web Services US East (N. Virginia) Region (<code>us-east-1</code>).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resolverip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Edns 0 Clientsubnetip",
			"name": "edns0clientsubnetip",
			"description": "If the resolver that you specified for resolverip supports EDNS0, specify the IPv4 or IPv6 address of a client in the applicable location, for example, <code>192.0.2.44</code> or <code>2001:db8:85a3::8a2e:370:7334</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "edns0clientsubnetip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Edns 0 Clientsubnetmask",
			"name": "edns0clientsubnetmask",
			"description": "<p>If you specify an IP address for <code>edns0clientsubnetip</code>, you can optionally specify the number of bits of the IP address that you want the checking tool to include in the DNS query. For example, if you specify <code>192.0.2.44</code> for <code>edns0clientsubnetip</code> and <code>24</code> for <code>edns0clientsubnetmask</code>, the checking tool will simulate a request from 192.0.2.0/24. The default value is 24 bits for IPv4 addresses and 64 bits for IPv6 addresses.</p> <p>The range of valid values depends on whether <code>edns0clientsubnetip</code> is an IPv4 or an IPv6 address:</p> <ul> <li> <p> <b>IPv4</b>: Specify a value between 0 and 32</p> </li> <li> <p> <b>IPv6</b>: Specify a value between 0 and 128</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "edns0clientsubnetmask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test DNS Answer"
					]
				}
			}
		},
];
